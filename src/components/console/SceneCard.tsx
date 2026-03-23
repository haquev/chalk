interface Scene {
  id: string;
  name: string;
  type: string;
  thumbnailPath: string | null;
}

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
          ? 'border-indigo-500 bg-indigo-500/10'
          : 'border-[#2a2a2a] bg-[#1a1a1a] hover:border-neutral-500'
        }
      `}
    >
      <div className="w-[100px] h-[56px] rounded bg-black overflow-hidden relative">
        {scene.thumbnailPath ? (
          <img src={scene.thumbnailPath} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-white/30">
            {scene.type}
          </div>
        )}
      </div>
      <span className="text-xs text-neutral-100 truncate max-w-[100px]">
        {scene.name}
      </span>
    </button>
  );
}
