import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { useOBS } from '../../hooks/useOBS';

export function StagePreview() {
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const { connected } = useOBS();

  useEffect(() => {
    if (!connected) return;
    const interval = setInterval(async () => {
      try {
        const src = await invoke<string>('get_obs_preview_frame');
        if (src) setPreviewSrc(src);
      } catch (e) {
        // ignore
      }
    }, 500);
    return () => clearInterval(interval);
  }, [connected]);

  return (
    <div className="flex-1 flex items-center justify-center bg-[#0f0f0f] p-4">
      <div className={`relative w-full max-w-2xl aspect-video rounded-lg overflow-hidden border border-[#2a2a2a] ${!connected ? 'bg-neutral-800' : 'bg-black'}`}>
        {!connected && (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-500 text-sm">
            Connecting to OBS...
          </div>
        )}
        {connected && previewSrc ? (
          <img src={previewSrc} className="w-full h-full object-contain" />
        ) : connected ? (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-500 text-sm">
            No preview available
          </div>
        ) : null}
      </div>
    </div>
  );
}
