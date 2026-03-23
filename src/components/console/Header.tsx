import { useOBS } from '../../hooks/useOBS';

export function Header() {
  const { connected } = useOBS();

  return (
    <div className="flex items-center justify-between px-4 h-10 bg-[#1a1a1a] border-b border-[#2a2a2a]">
      <span className="text-sm font-medium text-neutral-100">Chalk</span>
      <div className="flex items-center gap-4 text-xs text-neutral-500">
        <StatusDot
          color={connected ? 'bg-green-400' : 'bg-amber-400'}
          label={connected ? 'OBS connected' : 'OBS not fully connected'}
        />
      </div>
    </div>
  );
}

function StatusDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
      <span>{label}</span>
    </div>
  );
}
