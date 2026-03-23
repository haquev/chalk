use tauri::Manager;
use std::path::PathBuf;

pub fn is_first_run(app: &tauri::AppHandle) -> bool {
    let flag = app.path().app_data_dir().unwrap().join(".setup_complete");
    !flag.exists()
}

pub fn mark_setup_complete(app: &tauri::AppHandle) {
    let flag = app.path().app_data_dir().unwrap().join(".setup_complete");
    std::fs::create_dir_all(flag.parent().unwrap()).ok();
    std::fs::write(flag, "1").ok();
}
