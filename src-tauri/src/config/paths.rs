use std::path::PathBuf;
use tauri::Manager;

pub fn config_dir(app: &tauri::AppHandle) -> std::io::Result<PathBuf> {
    let path = app.path().app_data_dir().map_err(|_| {
        std::io::Error::new(std::io::ErrorKind::NotFound, "App data dir not found")
    })?;
    if !path.exists() {
        std::fs::create_dir_all(&path)?;
    }
    Ok(path)
}

pub fn scenes_file(app: &tauri::AppHandle) -> std::io::Result<PathBuf> {
    Ok(config_dir(app)?.join("scenes.json"))
}

pub fn db_file(app: &tauri::AppHandle) -> std::io::Result<PathBuf> {
    Ok(config_dir(app)?.join("chalk.db"))
}
