export function ProgressBar({ percent, text }: { percent: number; text: string }) {
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-chalk-muted mb-2">
        <span>{text}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="w-full h-2 bg-chalk-surface rounded-full overflow-hidden">
        <div 
          className="h-full bg-chalk-accent transition-all duration-300" 
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
