use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Scene {
    pub id: String,
    pub name: String,
    pub scene_type: SceneType,
    pub obs_scene_name: String,
    pub audio_profile: AudioProfile,
    pub thumbnail_path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "snake_case")]
pub enum SceneType {
    Slides,
    Webcam,
    Screen,
    Canvas,
    Custom,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AudioProfile {
    pub mic_level: f64,
    pub desktop_audio_level: f64,
    pub music_level: f64,
    pub noise_reduction: bool,
    pub mic_muted: bool,
}

impl AudioProfile {
    pub fn for_scene_type(scene_type: &SceneType) -> Self {
        match scene_type {
            SceneType::Slides => Self {
                mic_level: 0.8,
                desktop_audio_level: 0.0,
                music_level: 0.0,
                noise_reduction: true,
                mic_muted: false,
            },
            SceneType::Screen => Self {
                mic_level: 0.7,
                desktop_audio_level: 0.4,
                music_level: 0.0,
                noise_reduction: true,
                mic_muted: false,
            },
            SceneType::Webcam => Self {
                mic_level: 1.0,
                desktop_audio_level: 0.0,
                music_level: 0.0,
                noise_reduction: true,
                mic_muted: false,
            },
            SceneType::Canvas => Self {
                mic_level: 1.0,
                desktop_audio_level: 0.0,
                music_level: 0.15,
                noise_reduction: true,
                mic_muted: false,
            },
            SceneType::Custom => Self {
                mic_level: 0.8,
                desktop_audio_level: 0.0,
                music_level: 0.0,
                noise_reduction: true,
                mic_muted: false,
            },
        }
    }
}
