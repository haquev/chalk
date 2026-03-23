use serde::{Deserialize, Serialize};
use tauri::Manager;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WizardAnswers {
    pub has_webcam: bool,
    pub uses_slides: bool,
    pub shares_screen: bool,
    pub does_live_coding: bool,
    pub has_physical_whiteboard: bool,
}

impl Default for WizardAnswers {
    fn default() -> Self {
        Self {
            has_webcam: true,
            uses_slides: true,
            shares_screen: false,
            does_live_coding: false,
            has_physical_whiteboard: false,
        }
    }
}

pub fn is_first_run(app_handle: &tauri::AppHandle) -> bool {
    let data_dir = app_handle.path().app_data_dir().unwrap();
    !data_dir.join(".setup_complete").exists()
}

pub fn mark_setup_complete(app_handle: &tauri::AppHandle) {
    let data_dir = app_handle.path().app_data_dir().unwrap();
    std::fs::create_dir_all(&data_dir).ok();
    std::fs::write(data_dir.join(".setup_complete"), "1").ok();
}
