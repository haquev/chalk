import { SceneCard } from './SceneCard';

interface Props {
  scenes: any[];
  currentSceneId: string | null;
  onSwitch: (id: string) => void;
}

export function SceneDeck({ scenes, currentSceneId, onSwitch }: Props) {
  return (
    <div className="flex gap-3 px-4 py-3 bg-[#1a1a1a] border-t border-[#2a2a2a] overflow-x-auto min-h-[100px]">
      {scenes.length === 0 ? (
        <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
          No scenes loaded
        </div>
      ) : (
        scenes.map(scene => (
          <SceneCard
            key={scene.id}
            scene={scene}
            isActive={scene.id === currentSceneId}
            onClick={() => onSwitch(scene.id)}
          />
        ))
      )}
    </div>
  );
}
