import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { TeachingConsole } from './components/console/TeachingConsole';

function App() {
  const [firstRun, setFirstRun] = useState<boolean | null>(null);

  useEffect(() => {
    invoke('check_first_run').then((res) => setFirstRun(res as boolean)).catch(() => setFirstRun(false));
  }, []);

  if (firstRun === null) return <div className="bg-chalk-bg h-screen w-screen flex items-center justify-center text-chalk-text">Loading Chalk...</div>;

  if (firstRun) {
    return <div className="bg-chalk-bg h-screen w-screen flex items-center justify-center text-chalk-text">Wizard coming soon</div>;
  }

  return <TeachingConsole />;
}

export default App;
