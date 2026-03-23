import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';

export function StagePreview() {
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const src = await invoke<string>('get_obs_preview_frame');
        setPreviewSrc(src);
      } catch (e) {
        // ignore initially if OBS preview frame is not ready
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center bg-black p-4">
      <div className="relative w-full max-w-2xl aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-chalk-border">
        {previewSrc
          ? <img src={previewSrc} className="w-full h-full object-contain" />
          : <div className="flex items-center justify-center h-full text-chalk-muted text-sm tracking-wider">
              Waiting for OBS frame...
            </div>
        }
      </div>
    </div>
  );
}
