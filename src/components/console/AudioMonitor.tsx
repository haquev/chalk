import { AudioLevels } from '../../types';

interface Props {
  levels: AudioLevels;
}

function LevelBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-right">{label}</span>
      <div className="w-24 h-1.5 bg-chalk-border rounded-full overflow-hidden">
        <div
          className="h-full bg-chalk-accent rounded-full transition-all duration-75"
          style={{ width: `${value * 100}%` }}
        />
      </div>
      <span className="w-8">{Math.round(value * 100)}%</span>
    </div>
  );
}

export function AudioMonitor({ levels }: Props) {
  return (
    <div className="flex items-center gap-6 px-4 py-2 bg-chalk-surface border-t border-chalk-border text-xs text-chalk-muted">
      <LevelBar label="MIC" value={levels.mic} />
      <LevelBar label="DESK" value={levels.desktop} />
      <LevelBar label="MUSIC" value={levels.music} />
      <span className={levels.micMuted ? 'text-red-400 font-bold' : 'text-chalk-muted'}>
        {levels.micMuted ? '⊘ MIC MUTED' : ''}
      </span>
    </div>
  );
}
