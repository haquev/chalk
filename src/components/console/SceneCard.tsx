import { convertFileSrc } from '@tauri-apps/api/core';
import { Scene } from '../../types';

interface Props {
  scene: Scene;
  isActive: boolean;
  onClick: () => void;
}

export function SceneCard({ scene, isActive, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-1.5 p-2 rounded-lg
        border transition-all duration-150 min-w-[120px] 
        ${isActive
          ? 'border-chalk-accent bg-chalk-accent/10'
          : 'border-chalk-border bg-chalk-surface hover:border-chalk-muted'
        }
      `}
    >
      <div className="w-[100px] h-[56px] rounded bg-black overflow-hidden relative">
        {scene.thumbnailPath
          ? <img src={convertFileSrc(scene.thumbnailPath)} className="w-full h-full object-cover" />
          : <div className="absolute inset-0 flex items-center justify-center text-xs text-white/50">{scene.type}</div>
        }
      </div>
      <span className="text-xs text-chalk-text truncate max-w-[100px]">
        {scene.name}
      </span>
    </button>
  );
}
