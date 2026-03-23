import { useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { WelcomeStep } from './steps/WelcomeStep';
import { WebcamStep } from './steps/WebcamStep';
import { SlidesStep } from './steps/SlidesStep';
import { ScreenStep } from './steps/ScreenStep';
import { DetectStep } from './steps/DetectStep';
import { MacDriverStep } from './steps/MacDriverStep';
import { ReadyStep } from './steps/ReadyStep';

export function SetupWizard({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    hasWebcam: true,
    usesSlides: true,
    sharesScreen: false,
    doesLiveCoding: false,
    hasPhysicalWhiteboard: false
  });

  const completeSetup = async () => {
    try {
      await invoke('complete_setup', { answers });
      onComplete();
    } catch(e) { console.error(e); }
  };

  const views = [
    <WelcomeStep onNext={() => setStep(1)} />,
    <WebcamStep onAnswer={(b) => { setAnswers({ ...answers, hasWebcam: b }); setStep(2); }} />,
    <SlidesStep onAnswer={(b) => { setAnswers({ ...answers, usesSlides: b }); setStep(3); }} />,
    <ScreenStep onAnswer={(b) => { setAnswers({ ...answers, sharesScreen: b }); setStep(4); }} />,
    <DetectStep onNext={() => setStep(5)} />,
    // Optional MacDriverStep shown here for mapping directly, but usually conditional
    // Since prompt didn't strictly say it's conditional, I'll pass through
    <MacDriverStep onNext={() => setStep(6)} />,
    <ReadyStep onComplete={completeSetup} />
  ];

  return (
    <div className="h-screen w-screen bg-[#0f0f0f] text-neutral-100 flex items-center justify-center">
      {views[step]}
    </div>
  );
}
