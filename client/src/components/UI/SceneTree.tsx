import { useSceneStore } from '../../store/useSceneStore';
import { Box, Circle, Square, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export function SceneTree() {
  const objects = useSceneStore((state) => state.objects);
  const rootIds = useSceneStore((state) => state.rootIds);
  const selectedId = useSceneStore((state) => state.selectedId);
  const selectObject = useSceneStore((state) => state.selectObject);

  const getIcon = (type: string) => {
    switch(type) {
      case 'box': return <Box className="w-4 h-4" />;
      case 'sphere': return <Circle className="w-4 h-4" />;
      case 'plane': return <Square className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-64 border-r bg-card flex flex-col h-full">
      <div className="p-3 border-b text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
        <Layers className="w-4 h-4" /> Scene Graph
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 flex flex-col gap-1">
          {rootIds.map((id) => {
            const obj = objects[id];
            if (!obj) return null;
            
            return (
              <div
                key={id}
                onClick={() => selectObject(id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer transition-colors",
                  selectedId === id 
                    ? "bg-primary text-primary-foreground font-medium" 
                    : "hover:bg-accent hover:text-accent-foreground text-foreground"
                )}
              >
                {getIcon(obj.type)}
                <span>{obj.name}</span>
              </div>
            );
          })}
          
          {rootIds.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-xs italic">
              Scene is empty.<br/>Add objects from the toolbar.
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
