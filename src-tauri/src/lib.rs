pub mod audio;
pub mod config;
pub mod db;
pub mod obs;
pub mod scenes;
pub mod setup;

use std::sync::Arc;
use tauri::State;
use tauri::Manager;
use crate::audio::router::{AudioRouter};
use crate::obs::client::ObsClient;
use crate::scenes::state::SceneStore;
use crate::scenes::models::{Scene, AudioProfile, WizardAnswers};

struct AppState {
    obs_client: Arc<ObsClient>,
    scene_store: Arc<SceneStore>,
    audio_router: Arc<AudioRouter>,
}

#[tauri::command]
fn check_first_run(app: tauri::AppHandle) -> bool {
    crate::setup::wizard::is_first_run(&app)
}

#[tauri::command]
async fn run_installation(app: tauri::AppHandle) -> Result<(), String> {
    app.emit("install_progress", serde_json::json!({ "step": "Checking OBS...", "percent": 10 })).unwrap();
    if !crate::setup::obs_install::obs_is_installed() {
        app.emit("install_progress", serde_json::json!({ "step": "Installing OBS...", "percent": 20 })).unwrap();
        crate::setup::obs_install::install_obs().await?;
    }
    app.emit("install_progress", serde_json::json!({ "step": "Setting up audio...", "percent": 40 })).unwrap();
    crate::setup::driver_install::install_audio_driver().await?;
    app.emit("install_progress", serde_json::json!({ "step": "Configuring OBS...", "percent": 65 })).unwrap();
    app.emit("install_progress", serde_json::json!({ "step": "All set", "percent": 100 })).unwrap();
    Ok(())
}

#[tauri::command]
async fn complete_setup(answers: WizardAnswers, state: State<'_, AppState>, app: tauri::AppHandle) -> Result<(), String> {
    crate::setup::wizard::mark_setup_complete(&app);
    let new_scenes = crate::scenes::defaults::build_default_scenes(&answers);
    state.scene_store.set_scenes(new_scenes);
    Ok(())
}

#[tauri::command]
fn get_scenes(state: State<AppState>) -> Vec<Scene> {
    state.scene_store.get_scenes()
}

#[tauri::command]
fn get_current_scene(state: State<AppState>) -> Option<Scene> {
    state.scene_store.get_current_scene()
}

#[tauri::command]
async fn switch_scene(scene_id: String, state: State<'_, AppState>, app: tauri::AppHandle) -> Result<(), String> {
    state.scene_store
        .switch_to(&scene_id, &state.audio_router, &state.obs_client)
        .await
        .map_err(|e| format!("{:?}", e))?;
    
    app.emit("scene_switched", serde_json::json!({ "sceneId": scene_id })).unwrap();
    Ok(())
}

#[tauri::command]
async fn get_obs_preview_frame() -> Result<String, String> {
    // Stub
    Ok("".to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Stub the clients.
            let obs_client = Arc::new(ObsClient {
                request_tx: tokio::sync::mpsc::channel(32).0
            });
            let scene_store = Arc::new(SceneStore::new());
            let audio_router = Arc::new(AudioRouter::new(
                obs_client.clone(),
                AudioProfile::for_scene_type(&crate::scenes::models::SceneType::Webcam)
            ));

            app.manage(AppState {
                obs_client,
                scene_store,
                audio_router,
            });

            // Emit audio levels continually
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                loop {
                    handle.emit("audio_levels_update", serde_json::json!({
                        "mic": 0.8,
                        "desktop": 0.0,
                        "music": 0.0,
                        "micMuted": false
                    })).ok();
                    tokio::time::sleep(std::time::Duration::from_millis(60)).await;
                }
            });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            check_first_run,
            run_installation,
            complete_setup,
            get_scenes,
            get_current_scene,
            switch_scene,
            get_obs_preview_frame
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
