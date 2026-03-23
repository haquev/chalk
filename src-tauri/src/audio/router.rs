use crate::scenes::models::AudioProfile;
use crate::obs::client::ObsClient;
use std::sync::Arc;

pub struct AudioRouter {
    pub current_profile: std::sync::Mutex<AudioProfile>,
    pub obs_client: Arc<ObsClient>,
}

impl AudioRouter {
    pub fn new(obs_client: Arc<ObsClient>, init_profile: AudioProfile) -> Self {
        Self {
            current_profile: std::sync::Mutex::new(init_profile),
            obs_client,
        }
    }

    pub async fn apply_profile(&self, profile: &AudioProfile) -> Result<(), String> {
        self.obs_client.set_input_volume("Mic/Aux", profile.mic_level).await.map_err(|e| e.to_string())?;
        self.obs_client.set_input_volume("Desktop Audio", profile.desktop_audio_level).await.map_err(|e| e.to_string())?;
        self.obs_client.set_input_mute("Mic/Aux", profile.mic_muted).await.map_err(|e| e.to_string())?;
        
        let mut curr = self.current_profile.lock().unwrap();
        *curr = profile.clone();
        
        Ok(())
    }
}
