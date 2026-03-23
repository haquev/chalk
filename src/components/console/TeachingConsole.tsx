import { useScenes, useAudio, useOBS } from '../../hooks';
import { SceneDeck } from './SceneDeck';
import { AudioMonitor } from './AudioMonitor';
import { StagePreview } from './StagePreview';

function Header() {
  const obsStatus = useOBS();

  return (
    <div className="flex items-center justify-between px-4 h-10 bg-chalk-surface border-b border-chalk-border">
      <span className="text-sm font-medium text-chalk-text">Chalk</span>
      <div className="flex items-center gap-4 text-xs text-chalk-muted">
        <StatusDot
          color={obsStatus.connected ? 'green' : 'red'}
          label={obsStatus.connected ? 'OBS connected' : 'OBS disconnected'}
        />
      </div>
    </div>
  );
}

function StatusDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-1.5 h-1.5 rounded-full ${
        color === 'green' ? 'bg-green-400' :
        color === 'amber' ? 'bg-amber-400' : 'bg-red-400'
      }`} />
      <span>{label}</span>
    </div>
  );
}

export function TeachingConsole() {
  const { scenes, currentSceneId, switchScene } = useScenes();
  const audioLevels = useAudio();

  return (
    <div className="flex flex-col h-screen bg-chalk-bg text-chalk-text">
      <Header />
      <StagePreview />
      <SceneDeck
        scenes={scenes}
        currentSceneId={currentSceneId}
        onSwitch={switchScene}
      />
      <AudioMonitor levels={audioLevels} />
    </div>
  );
}
