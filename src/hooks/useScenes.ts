import { useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { useSceneStore } from '../store/sceneStore';

export function useScenes() {
  const { scenes, currentSceneId, setScenes, setCurrentSceneId } = useSceneStore();

  useEffect(() => {
    // Load scenes from Rust on mount
    invoke<any[]>('get_scenes').then(setScenes);
    invoke<any>('get_current_scene').then((s) => s && setCurrentSceneId(s.id));

    // Listen for scene switch events from backend
    const unlisten = listen<{ sceneId: string }>('scene_switched', (event) => {
      setCurrentSceneId(event.payload.sceneId);
    });

    return () => { unlisten.then(fn => fn()); };
  }, []);

  const switchScene = async (sceneId: string) => {
    await invoke('switch_scene', { sceneId });
  };

  return { scenes, currentSceneId, switchScene };
}
