use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub enum SceneType {
    Slides,
    Webcam,
    Screen,
    Canvas,
    Custom,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AudioProfile {
    pub mic_level: f32,
    pub desktop_audio_level: f32,
    pub music_level: f32,
    pub noise_reduction: bool,
    pub mic_muted: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Scene {
    pub id: String,
    pub name: String,
    pub r#type: SceneType,
    pub obs_scene_name: String,
    pub audio_profile: AudioProfile,
    pub thumbnail_path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WizardAnswers {
    pub has_webcam: bool,
    pub uses_slides: bool,
    pub shares_screen: bool,
    pub does_live_coding: bool,
    pub has_physical_whiteboard: bool,
}
