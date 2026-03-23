use tokio_tungstenite::{connect_async, tungstenite::Message};
use futures_util::{StreamExt, SinkExt};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::Mutex;
use url::Url;

type WsSender = futures_util::stream::SplitSink<tokio_tungstenite::WebSocketStream<tokio_tungstenite::MaybeTlsStream<tokio::net::TcpStream>>, Message>;

pub struct ObsClient {
    connected: Arc<Mutex<bool>>,
    ws_url: String,
    password: Option<String>,
    sender: Arc<Mutex<Option<WsSender>>>,
}

impl ObsClient {
    pub fn new(port: u16, password: Option<String>) -> Self {
        Self {
            connected: Arc::new(Mutex::new(false)),
            ws_url: format!("ws://localhost:{}", port),
            password,
            sender: Arc::new(Mutex::new(None)),
        }
    }

    pub async fn connect(&self) -> Result<(), anyhow::Error> {
        let url = Url::parse(&self.ws_url)?;
        let (ws_stream, _): (tokio_tungstenite::WebSocketStream<tokio_tungstenite::MaybeTlsStream<tokio::net::TcpStream>>, _) = connect_async(url).await?;
        let (mut write, mut read) = ws_stream.split();

        // Wait for Hello (op 0)
        if let Some(msg) = read.next().await {
            if let Ok(Message::Text(text)) = msg {
                let hello: Value = serde_json::from_str(&text)?;
                if hello.get("op").and_then(|v| v.as_u64()) == Some(0) {
                    // Send Identify (op 1)
                    let identify = json!({
                        "op": 1,
                        "d": {
                            "rpcVersion": 1,
                            "eventSubscriptions": 0
                        }
                    });
                    write.send(Message::Text(identify.to_string())).await?;
                    
                    // Wait for Identified (op 2)
                    if let Some(resp) = read.next().await {
                        if let Ok(Message::Text(r_text)) = resp {
                            let identified: Value = serde_json::from_str(&r_text)?;
                            if identified.get("op").and_then(|v| v.as_u64()) == Some(2) {
                                *self.connected.lock().await = true;
                                *self.sender.lock().await = Some(write);
                                // Spawn reader loop to keep connection alive
                                let conn_state = self.connected.clone();
                                tokio::spawn(async move {
                                    while let Some(m) = read.next().await {
                                        if m.is_err() { break; }
                                    }
                                    *conn_state.lock().await = false;
                                });
                                return Ok(());
                            }
                        }
                    }
                }
            }
        }
        
        anyhow::bail!("Failed to complete handshake")
    }

    pub async fn set_current_scene(&self, scene_name: &str) -> Result<(), anyhow::Error> {
        let req = json!({
            "op": 6,
            "d": {
                "requestType": "SetCurrentProgramScene",
                "requestId": uuid::Uuid::new_v4().to_string(),
                "requestData": { "sceneName": scene_name }
            }
        });
        
        let mut sender_guard = self.sender.lock().await;
        if let Some(s) = sender_guard.as_mut() {
            s.send(Message::Text(req.to_string())).await?;
        }
        Ok(())
    }

    pub async fn set_input_volume(&self, input_name: &str, volume: f64) -> Result<(), anyhow::Error> {
        let req = json!({
            "op": 6,
            "d": {
                "requestType": "SetInputVolume",
                "requestId": uuid::Uuid::new_v4().to_string(),
                "requestData": { 
                    "inputName": input_name,
                    "inputVolumeMul": volume 
                }
            }
        });
        
        let mut sender_guard = self.sender.lock().await;
        if let Some(s) = sender_guard.as_mut() {
            s.send(Message::Text(req.to_string())).await?;
        }
        Ok(())
    }

    pub async fn set_input_mute(&self, input_name: &str, muted: bool) -> Result<(), anyhow::Error> {
        let req = json!({
            "op": 6,
            "d": {
                "requestType": "SetInputMute",
                "requestId": uuid::Uuid::new_v4().to_string(),
                "requestData": { 
                    "inputName": input_name,
                    "inputMuted": muted 
                }
            }
        });
        
        let mut sender = self.sender.lock().await;
        if let Some(s) = sender.as_mut() {
            s.send(Message::Text(req.to_string())).await?;
        }
        Ok(())
    }

    pub async fn is_connected(&self) -> bool {
        *self.connected.lock().await
    }
}
