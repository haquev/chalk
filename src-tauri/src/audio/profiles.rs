use crate::scenes::models::{AudioProfile, SceneType};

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
                desktop_audio_level: 0.2,
                music_level: 0.0,
                noise_reduction: true,
                mic_muted: false,
            },
        }
    }
}
