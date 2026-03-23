use std::sync::Arc;
use tokio::sync::Mutex;
use crate::scenes::models::{Scene, SceneType};
use crate::audio::profiles::AudioProfile;

pub struct SceneStore {
    scenes: Vec<Scene>,
    current_scene_id: Option<String>,
    is_transitioning: bool,
}

impl SceneStore {
    pub fn new() -> Self {
        Self {
            scenes: vec![],
            current_scene_id: None,
            is_transitioning: false,
        }
    }

    pub fn load_scenes(&mut self, scenes: Vec<Scene>) {
        self.scenes = scenes;
    }

    pub fn get_scenes(&self) -> Vec<Scene> {
        self.scenes.clone()
    }

    pub fn get_current(&self) -> Option<&Scene> {
        self.current_scene_id.as_ref()
            .and_then(|id| self.scenes.iter().find(|s| &s.id == id))
    }

    pub async fn switch_to(
        &mut self,
        scene_id: &str,
        obs: &crate::obs::client::ObsClient,
    ) -> Result<(), anyhow::Error> {
        if self.current_scene_id.as_deref() == Some(scene_id) {
            return Ok(());
        }
        if self.is_transitioning {
            return Ok(());
        }

        let scene = self.scenes.iter()
            .find(|s| s.id == scene_id)
            .ok_or_else(|| anyhow::anyhow!("Scene not found"))?
            .clone();

        self.is_transitioning = true;

        // Audio FIRST
        obs.set_input_volume("Mic/Aux", scene.audio_profile.mic_level).await?;
        obs.set_input_volume("Desktop Audio", scene.audio_profile.desktop_audio_level).await?;
        obs.set_input_mute("Mic/Aux", scene.audio_profile.mic_muted).await?;

        // Video SECOND
        obs.set_current_scene(&scene.obs_scene_name).await?;

        self.current_scene_id = Some(scene_id.to_string());
        self.is_transitioning = false;

        Ok(())
    }
}
