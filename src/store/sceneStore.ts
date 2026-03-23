import { create } from 'zustand';
import { Scene } from '../types';
import { invoke } from '@tauri-apps/api/core';

interface SceneStore {
  scenes: Scene[];
  currentSceneId: string | null;
  setScenes: (scenes: Scene[]) => void;
  setCurrentScene: (id: string) => void;
  fetchScenes: () => Promise<void>;
  switchScene: (id: string) => Promise<void>;
}

export const useSceneStore = create<SceneStore>((set) => ({
  scenes: [],
  currentSceneId: null,
  setScenes: (scenes) => set({ scenes }),
  setCurrentScene: (id) => set({ currentSceneId: id }),
  fetchScenes: async () => {
    try {
      const dbScenes = await invoke<Scene[]>('get_scenes');
      const curr = await invoke<Scene>('get_current_scene').catch(() => null);
      set({ scenes: dbScenes, currentSceneId: curr?.id || null });
    } catch(err) {
      console.error(err);
    }
  },
  switchScene: async (id) => {
    try {
      await invoke('switch_scene', { sceneId: id });
    } catch (e) {
      console.error(e);
    }
  }
}));
