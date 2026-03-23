import { useState } from 'react';
import { WizardAnswers } from '../../types';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

export function SetupWizard({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<WizardAnswers>>({});
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing...');

  const steps = [
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h1 className="text-3xl font-bold mb-4">Welcome to Chalk</h1>
      <p className="text-chalk-muted mb-8">We'll set up everything you need for a great live class. Takes about 2 minutes.</p>
      <button onClick={() => setStep(1)} className="bg-chalk-accent text-white px-8 py-3 rounded-lg hover:bg-chalk-accent/90 transition-colors">Let's go</button>
    </div>,
    <div className="flex flex-col items-start justify-center p-8 max-w-lg mx-auto h-full">
      <h2 className="text-2xl font-bold mb-6">Do you use a webcam?</h2>
      <div className="flex gap-4">
        <button onClick={() => { setAnswers({ ...answers, hasWebcam: true }); setStep(2); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text hover:bg-chalk-surface/80">Yes</button>
        <button onClick={() => { setAnswers({ ...answers, hasWebcam: false }); setStep(2); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text hover:bg-chalk-surface/80">No, just voice</button>
      </div>
    </div>,
    <div className="flex flex-col items-start justify-center p-8 max-w-lg mx-auto h-full">
      <h2 className="text-2xl font-bold mb-6">Do you teach with slides?</h2>
      <div className="flex gap-4">
        <button onClick={() => { setAnswers({ ...answers, usesSlides: true }); setStep(3); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text">Yes</button>
        <button onClick={() => { setAnswers({ ...answers, usesSlides: false }); setStep(3); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text">No</button>
      </div>
    </div>,
    <div className="flex flex-col items-start justify-center p-8 max-w-lg mx-auto h-full">
      <h2 className="text-2xl font-bold mb-2">Do you share your screen?</h2>
      <p className="text-chalk-muted text-sm mb-6">For demos, live coding, or showing a website</p>
      <div className="flex gap-4">
        <button onClick={() => { setAnswers({ ...answers, sharesScreen: true }); startInstallation(); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text">Yes</button>
        <button onClick={() => { setAnswers({ ...answers, sharesScreen: false }); startInstallation(); }} className="px-6 py-3 bg-chalk-surface border border-chalk-border rounded text-chalk-text">No</button>
      </div>
    </div>,
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h2 className="text-2xl font-bold mb-6">Getting things ready</h2>
      <div className="w-full bg-chalk-surface rounded-full h-2 mb-4">
        <div className="bg-chalk-accent h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="text-chalk-muted">{status}</p>
    </div>,
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h2 className="text-3xl font-bold mb-4">You're ready to teach</h2>
      <p className="text-chalk-muted mb-8">Chalk has set up your scenes for your class. Switch between them anytime — audio adjusts automatically.</p>
      <button onClick={() => completeSetup()} className="bg-chalk-accent text-white px-8 py-3 rounded-lg">Open my teaching console</button>
    </div>
  ];

  const startInstallation = async () => {
    setStep(4);
    
    // Listen to progress
    const unlisten = await listen('install_progress', (e: any) => {
      setProgress(e.payload.percent);
      setStatus(e.payload.step);
    });

    try {
      await invoke('run_installation');
      setStep(5);
    } catch(err) {
      console.error(err);
      setStatus('Installation failed. ' + err);
    }
    unlisten();
  };

  const completeSetup = async () => {
    try {
      await invoke('complete_setup', { answers });
      onComplete();
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <div className="h-screen w-screen bg-chalk-bg text-chalk-text flex items-center justify-center">
      {steps[step]}
    </div>
  );
}
