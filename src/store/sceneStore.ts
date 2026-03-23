import { create } from 'zustand';

interface Scene {
  id: string;
  name: string;
  type: 'slides' | 'webcam' | 'screen' | 'canvas' | 'custom';
  obsSceneName: string;
  audioProfile: {
    micLevel: number;
    desktopAudioLevel: number;
    musicLevel: number;
    noiseReduction: boolean;
    micMuted: boolean;
  };
  thumbnailPath: string | null;
}

interface SceneStore {
  scenes: Scene[];
  currentSceneId: string | null;
  isTransitioning: boolean;
  setScenes: (scenes: Scene[]) => void;
  setCurrentSceneId: (id: string) => void;
  setTransitioning: (v: boolean) => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  scenes: [],
  currentSceneId: null,
  isTransitioning: false,
  setScenes: (scenes) => set({ scenes }),
  setCurrentSceneId: (id) => set({ currentSceneId: id }),
  setTransitioning: (v) => set({ isTransitioning: v }),
}));
