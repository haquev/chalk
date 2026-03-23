use futures_util::{SinkExt, StreamExt};
use serde::{Deserialize, Serialize};
use serde_json::json;
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::{mpsc, Mutex};
use tokio_tungstenite::{connect_async, tungstenite::protocol::Message};
use url::Url;

#[derive(Serialize)]
pub struct ObsOp {
    pub op: u8,
    pub d: serde_json::Value,
}

#[derive(Clone)]
pub struct ObsClient {
    request_tx: mpsc::Sender<(String, serde_json::Value)>,
}

impl ObsClient {
    pub async fn new(url: &str) -> std::result::Result<Self, String> {
        let (ws_stream, _) = connect_async(Url::parse(url).unwrap())
            .await
            .map_err(|e| format!("Failed to connect to OBS: {:?}", e))?;

        let (mut write, mut read) = ws_stream.split();
        let (req_tx, mut req_rx) = mpsc::channel::<(String, serde_json::Value)>(32);

        // Reader loop
        tokio::spawn(async move {
            while let Some(msg) = read.next().await {
                // handle incoming, etc
            }
        });

        // Writer loop
        let req_rx = Arc::new(Mutex::new(req_rx));
        let mut rx = req_rx.clone();
        tokio::spawn(async move {
            let mut rx = rx.lock().await;
            while let Some((request_type, request_data)) = rx.recv().await {
                let payload = json!({
                    "op": 6, // Request
                    "d": {
                        "requestType": request_type,
                        "requestId": uuid::Uuid::new_v4().to_string(),
                        "requestData": request_data
                    }
                });
                let _ = write.send(Message::Text(payload.to_string())).await;
            }
        });

        Ok(Self { request_tx: req_tx })
    }

    pub async fn send_request(&self, request_type: &str, request_data: serde_json::Value) -> Result<(), String> {
        self.request_tx
            .send((request_type.to_string(), request_data))
            .await
            .map_err(|e| format!("Failed to send request: {:?}", e))?;
        Ok(())
    }

    pub async fn set_current_scene(&self, scene_name: &str) -> Result<(), String> {
        self.send_request("SetCurrentProgramScene", json!({ "sceneName": scene_name })).await
    }

    pub async fn set_input_volume(&self, input_name: &str, volume: f32) -> Result<(), String> {
        self.send_request("SetInputVolume", json!({ "inputName": input_name, "inputVolumeDb": 0.0, "inputVolumeMul": volume })).await
    }

    pub async fn set_input_mute(&self, input_name: &str, muted: bool) -> Result<(), String> {
        self.send_request("SetInputMute", json!({ "inputName": input_name, "inputMuted": muted })).await
    }
}
