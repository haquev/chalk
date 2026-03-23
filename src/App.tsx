import { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { SetupWizard } from './components/wizard/SetupWizard';
import { TeachingConsole } from './components/console/TeachingConsole';

export default function App() {
  const [isFirstRun, setIsFirstRun] = useState<boolean | null>(null);

  useEffect(() => {
    invoke<boolean>('check_first_run').then(setIsFirstRun);
  }, []);

  if (isFirstRun === null) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0f0f0f] text-neutral-500">
        Loading...
      </div>
    );
  }

  if (isFirstRun) {
    return <SetupWizard onComplete={() => setIsFirstRun(false)} />;
  }

  return <TeachingConsole />;
}
