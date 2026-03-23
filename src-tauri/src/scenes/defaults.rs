use crate::scenes::models::{AudioProfile, Scene, SceneType, WizardAnswers};
use uuid::Uuid;

pub fn build_default_scenes(answers: &WizardAnswers) -> Vec<Scene> {
    let mut scenes = vec![];

    // Everyone gets a webcam scene
    scenes.push(Scene {
        id: Uuid::new_v4().to_string(),
        name: "Just me".to_string(),
        r#type: SceneType::Webcam,
        obs_scene_name: "chalk-webcam".to_string(),
        audio_profile: AudioProfile::for_scene_type(&SceneType::Webcam),
        thumbnail_path: None,
    });

    if answers.uses_slides {
        scenes.push(Scene {
            id: Uuid::new_v4().to_string(),
            name: "My slides".to_string(),
            r#type: SceneType::Slides,
            obs_scene_name: "chalk-slides".to_string(),
            audio_profile: AudioProfile::for_scene_type(&SceneType::Slides),
            thumbnail_path: None,
        });

        // Slides + face cam side by side
        scenes.push(Scene {
            id: Uuid::new_v4().to_string(),
            name: "Slides + me".to_string(),
            r#type: SceneType::Slides,
            obs_scene_name: "chalk-slides-cam".to_string(),
            audio_profile: AudioProfile::for_scene_type(&SceneType::Slides),
            thumbnail_path: None,
        });
    }

    if answers.shares_screen || answers.does_live_coding {
        scenes.push(Scene {
            id: Uuid::new_v4().to_string(),
            name: "My screen".to_string(),
            r#type: SceneType::Screen,
            obs_scene_name: "chalk-screen".to_string(),
            audio_profile: AudioProfile::for_scene_type(&SceneType::Screen),
            thumbnail_path: None,
        });
    }

    // Everyone gets a canvas
    scenes.push(Scene {
        id: Uuid::new_v4().to_string(),
        name: "Drawing board".to_string(),
        r#type: SceneType::Canvas,
        obs_scene_name: "chalk-canvas".to_string(),
        audio_profile: AudioProfile::for_scene_type(&SceneType::Canvas),
        thumbnail_path: None,
    });

    scenes
}
