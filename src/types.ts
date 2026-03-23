export interface Scene {
  id: string;
  name: string;
  type: 'slides' | 'webcam' | 'screen' | 'canvas' | 'custom';
  obsSceneName: string;
  audioProfile: AudioProfile;
  thumbnailPath: string | null;
}

export interface AudioProfile {
  micLevel: number;
  desktopAudioLevel: number;
  musicLevel: number;
  noiseReduction: boolean;
  micMuted: boolean;
}

export interface WizardAnswers {
  hasWebcam: boolean;
  usesSlides: boolean;
  sharesScreen: boolean;
  doesLiveCoding: boolean;
  hasPhysicalWhiteboard: boolean;
}

export interface AudioLevels {
  mic: number;
  desktop: number;
  music: number;
  micMuted: boolean;
}
