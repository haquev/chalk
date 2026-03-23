import { useState, useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';

interface AudioLevels {
  mic: number;
  desktop: number;
  music: number;
  micMuted: boolean;
}

export function useAudio(): AudioLevels {
  const [levels, setLevels] = useState<AudioLevels>({
    mic: 0, desktop: 0, music: 0, micMuted: false
  });

  useEffect(() => {
    const unlisten = listen<AudioLevels>('audio_levels_update', (event) => {
      setLevels(event.payload);
    });
    return () => { unlisten.then(fn => fn()); };
  }, []);

  return levels;
}
