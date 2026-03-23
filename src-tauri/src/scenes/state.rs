use crate::audio::router::AudioRouter;
use crate::obs::client::ObsClient;
use crate::scenes::models::Scene;
use std::sync::Arc;

pub struct SceneStore {
    pub scenes: std::sync::Mutex<Vec<Scene>>,
    pub current_scene_id: std::sync::Mutex<Option<String>>,
    pub is_transitioning: std::sync::Mutex<bool>,
}

#[derive(Debug)]
pub enum SceneError {
    TransitionInProgress,
    NotFound,
    Other(String),
}

impl SceneStore {
    pub fn new() -> Self {
        Self {
            scenes: std::sync::Mutex::new(vec![]),
            current_scene_id: std::sync::Mutex::new(None),
            is_transitioning: std::sync::Mutex::new(false),
        }
    }

    pub fn set_scenes(&self, new_scenes: Vec<Scene>) {
        *self.scenes.lock().unwrap() = new_scenes;
    }

    pub fn get_scenes(&self) -> Vec<Scene> {
        self.scenes.lock().unwrap().clone()
    }

    pub fn get_current_scene(&self) -> Option<Scene> {
        let curr_id = self.current_scene_id.lock().unwrap().clone()?;
        self.scenes.lock().unwrap().iter().find(|s| s.id == curr_id).cloned()
    }

    pub async fn switch_to(
        &self,
        scene_id: &str,
        audio_router: &AudioRouter,
        obs_client: &ObsClient,
    ) -> Result<(), SceneError> {
        let mut is_trans = self.is_transitioning.lock().unwrap();
        if *is_trans {
            return Err(SceneError::TransitionInProgress);
        }
        
        {
            let curr = self.current_scene_id.lock().unwrap();
            if curr.as_deref() == Some(scene_id) {
                return Ok(());
            }
        }

        let scenes = self.scenes.lock().unwrap();
        let scene = scenes.iter().find(|s| s.id == scene_id).cloned().ok_or(SceneError::NotFound)?;
        drop(scenes);

        *is_trans = true;
        drop(is_trans); // Unlock before async

        // Audio FIRST
        if let Err(e) = audio_router.apply_profile(&scene.audio_profile).await {
            *self.is_transitioning.lock().unwrap() = false;
            return Err(SceneError::Other(e));
        }

        // obs SECOND
        if let Err(e) = obs_client.set_current_scene(&scene.obs_scene_name).await {
            *self.is_transitioning.lock().unwrap() = false;
            return Err(SceneError::Other(e));
        }

        *self.current_scene_id.lock().unwrap() = Some(scene_id.to_string());
        *self.is_transitioning.lock().unwrap() = false;
        
        Ok(())
    }
}
