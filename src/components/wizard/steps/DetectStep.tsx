import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

export function DetectStep({ onNext }: { onNext: () => void }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing...');

  useEffect(() => {
    let unlisten: any;
    const start = async () => {
      unlisten = await listen('install_progress', (e: any) => {
        setProgress(e.payload.percent);
        setStatus(e.payload.step);
      });
      try {
        await invoke('run_installation');
        onNext();
      } catch (e) {
        setStatus('Failed: ' + e);
      }
    };
    start();
    return () => { if (unlisten) unlisten.then((f: any) => f()); };
  }, [onNext]);

  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h2 className="text-2xl font-bold mb-6 text-neutral-100">Getting things ready</h2>
      <div className="w-full bg-[#1a1a1a] rounded-full h-2 mb-4 overflow-hidden border border-[#2a2a2a]">
        <div className="bg-indigo-500 h-2 transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="text-neutral-500 text-sm">{status}</p>
    </div>
  );
}
