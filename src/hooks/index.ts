import { useEffect, useState } from 'react';
import { listen } from '@tauri-apps/api/event';
import { useSceneStore } from '../store/sceneStore';
import { AudioLevels } from '../types';

export function useScenes() {
  const store = useSceneStore();

  useEffect(() => {
    store.fetchScenes();
    const unlisten = listen<{ sceneId: string }>('scene_switched', (evt) => {
      store.setCurrentScene(evt.payload.sceneId);
    });

    return () => {
      unlisten.then(f => f());
    }
  }, []);

  return {
    scenes: store.scenes,
    currentSceneId: store.currentSceneId,
    switchScene: store.switchScene,
  };
}

export function useAudio() {
  const [levels, setLevels] = useState<AudioLevels>({ mic: 0, desktop: 0, music: 0, micMuted: false });

  useEffect(() => {
    const unlisten = listen<AudioLevels>('audio_levels_update', (evt) => {
      setLevels(evt.payload);
    });
    return () => {
      unlisten.then(f => f());
    }
  }, []);

  return levels;
}

export function useOBS() {
  const [connected, setConnected] = useState(false);
  
  useEffect(() => {
    // Poll or listen for status
    const unlisten = listen<boolean>('obs_connection_changed', (evt) => {
      setConnected(evt.payload);
    });
    return () => { unlisten.then(f => f()); };
  }, []);

  return { connected };
}
