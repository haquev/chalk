import { useAudio } from '../../hooks/useAudio';

function LevelBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-right">{label}</span>
      <div className="w-24 h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-75"
          style={{ width: `${value * 100}%` }}
        />
      </div>
      <span className="w-8">{Math.round(value * 100)}%</span>
    </div>
  );
}

export function AudioMonitor() {
  const levels = useAudio();

  return (
    <div className="flex items-center gap-6 px-4 py-2 bg-[#1a1a1a] border-t border-[#2a2a2a] text-xs text-neutral-500">
      <LevelBar label="MIC" value={levels.mic} />
      <LevelBar label="DESK" value={levels.desktop} />
      <LevelBar label="MUSIC" value={levels.music} />
      <span className={levels.micMuted ? 'text-red-400 font-bold' : 'text-neutral-500'}>
        {levels.micMuted ? '⊘ MIC MUTED' : ''}
      </span>
    </div>
  );
}
