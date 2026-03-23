import { Scene } from '../../types';
import { SceneCard } from './SceneCard';

interface Props {
  scenes: Scene[];
  currentSceneId: string | null;
  onSwitch: (id: string) => void;
}

export function SceneDeck({ scenes, currentSceneId, onSwitch }: Props) {
  return (
    <div className="flex gap-3 px-4 py-3 bg-chalk-surface border-t border-chalk-border overflow-x-auto min-h-[100px]">
      {scenes.map(scene => (
        <SceneCard
          key={scene.id}
          scene={scene}
          isActive={scene.id === currentSceneId}
          onClick={() => onSwitch(scene.id)}
        />
      ))}
    </div>
  );
}
