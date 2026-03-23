pub mod audio;
pub mod config;
pub mod db;
pub mod obs;
pub mod scenes;
pub mod setup;

use tauri::State;
use tauri::Manager;
use tauri::Emitter;
use std::sync::Arc;
use tokio::sync::Mutex;

pub struct AppState {
    pub obs: Arc<Mutex<crate::obs::client::ObsClient>>,
    pub scenes: Arc<Mutex<crate::scenes::state::SceneStore>>,
    pub setup_complete: Arc<Mutex<bool>>,
}

#[tauri::command]
async fn check_first_run(app_handle: tauri::AppHandle) -> Result<bool, String> {
    Ok(crate::setup::wizard::is_first_run(&app_handle))
}

#[tauri::command]
async fn get_scenes(state: State<'_, AppState>) -> Result<Vec<crate::scenes::models::Scene>, String> {
    let store = state.scenes.lock().await;
    Ok(store.get_scenes())
}

#[tauri::command]
async fn get_current_scene(state: State<'_, AppState>) -> Result<Option<crate::scenes::models::Scene>, String> {
    let store = state.scenes.lock().await;
    Ok(store.get_current().cloned())
}

#[tauri::command]
async fn switch_scene(scene_id: String, state: State<'_, AppState>, app: tauri::AppHandle) -> Result<(), String> {
    let obs = state.obs.lock().await;
    let mut scenes = state.scenes.lock().await;
    scenes.switch_to(&scene_id, &obs).await.map_err(|e| e.to_string())?;
    
    app.emit("scene_switched", serde_json::json!({ "sceneId": scene_id })).unwrap();
    Ok(())
}

#[tauri::command]
async fn get_obs_connection_status(state: State<'_, AppState>) -> Result<bool, String> {
    let obs = state.obs.lock().await;
    Ok(obs.is_connected().await)
}

#[tauri::command]
async fn complete_setup(
    answers: crate::setup::wizard::WizardAnswers,
    state: State<'_, AppState>,
    app_handle: tauri::AppHandle
) -> Result<(), String> {
    let new_scenes = crate::scenes::defaults::build_default_scenes(&answers);
    
    {
        let mut store = state.scenes.lock().await;
        store.load_scenes(new_scenes.clone());
    }

    let Ok(data_dir) = app_handle.path().app_data_dir() else {
        return Err("App data dir not found".to_string());
    };
    std::fs::create_dir_all(&data_dir).ok();
    
    if let Ok(json) = serde_json::to_string(&new_scenes) {
        std::fs::write(data_dir.join("scenes.json"), json).ok();
    }
    
    crate::setup::wizard::mark_setup_complete(&app_handle);
    *state.setup_complete.lock().await = true;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let obs = Arc::new(Mutex::new(
        crate::obs::client::ObsClient::new(4455, None)
    ));
    let scenes = Arc::new(Mutex::new(
        crate::scenes::state::SceneStore::new()
    ));

    tauri::Builder::default()
        .manage(AppState { 
            obs, 
            scenes, 
            setup_complete: Arc::new(Mutex::new(false)) 
        })
        .invoke_handler(tauri::generate_handler![
            check_first_run,
            get_scenes,
            get_current_scene,
            switch_scene,
            get_obs_connection_status,
            complete_setup,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
