import { Toolbar } from '@/components/UI/Toolbar';
import { SceneTree } from '@/components/UI/SceneTree';
import { PropertiesPanel } from '@/components/UI/PropertiesPanel';
import SceneCanvas from '@/components/Scene/SceneCanvas';
import { useAutoSave } from '@/hooks/useAutoSave';

export default function Editor() {
  useAutoSave();

  return (
    <div className="flex flex-col h-screen w-screen bg-background overflow-hidden">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <SceneTree />
        <div className="flex-1 relative bg-black">
           <SceneCanvas />
        </div>
        <PropertiesPanel />
      </div>
    </div>
  );
}
