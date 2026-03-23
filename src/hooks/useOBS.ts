import { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

export function useOBS() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    invoke<boolean>('get_obs_connection_status').then(setConnected);

    const unlisten = listen<boolean>('obs_connection_changed', (event) => {
      setConnected(event.payload);
    });

    return () => { unlisten.then(fn => fn()); };
  }, []);

  return { connected };
}
