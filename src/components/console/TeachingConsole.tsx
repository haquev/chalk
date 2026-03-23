import { useScenes } from '../../hooks/useScenes';
import { Header } from './Header';
import { StagePreview } from './StagePreview';
import { SceneDeck } from './SceneDeck';
import { AudioMonitor } from './AudioMonitor';

export function TeachingConsole() {
  const { scenes, currentSceneId, switchScene } = useScenes();

  return (
    <div className="flex flex-col h-screen bg-[#0f0f0f] text-neutral-100">
      <Header />
      <StagePreview />
      <SceneDeck
        scenes={scenes}
        currentSceneId={currentSceneId}
        onSwitch={switchScene}
      />
      <AudioMonitor />
    </div>
  );
}
