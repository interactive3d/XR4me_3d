import { useSceneStore } from '../../store/useSceneStore';
import { Sliders, Maximize, Move, Rotate3D, Type } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

export function PropertiesPanel() {
  const selectedId = useSceneStore((state) => state.selectedId);
  const objects = useSceneStore((state) => state.objects);
  const updateObject = useSceneStore((state) => state.updateObject);
  
  const object = selectedId ? objects[selectedId] : null;

  if (!object) {
    return (
      <div className="w-72 border-l bg-card p-4 text-center text-muted-foreground text-sm flex flex-col items-center justify-center h-full">
        <Sliders className="w-8 h-8 mb-2 opacity-50" />
        <p>Select an object to view properties</p>
      </div>
    );
  }

  const handleChange = (key: keyof typeof object, value: any) => {
    updateObject(object.id, { [key]: value });
  };
  
  const handleVectorChange = (key: 'position' | 'rotation' | 'scale', axis: 0 | 1 | 2, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    
    const newVector = [...object[key]];
    newVector[axis] = numValue;
    updateObject(object.id, { [key]: newVector as [number, number, number] });
  };

  return (
    <div className="w-72 border-l bg-card flex flex-col h-full">
       <div className="p-3 border-b text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
        <Sliders className="w-4 h-4" /> Properties
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          
          {/* Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-medium">
              <Type className="w-4 h-4" />
              <span>Identity</span>
            </div>
            <div className="grid gap-2">
              <div className="grid gap-1.5">
                <Label htmlFor="name" className="text-xs text-muted-foreground">Name</Label>
                <Input 
                  id="name" 
                  value={object.name} 
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="h-8"
                />
              </div>
              <div className="grid gap-1.5">
                 <Label htmlFor="color" className="text-xs text-muted-foreground">Color</Label>
                 <div className="flex gap-2">
                   <Input 
                      id="color" 
                      type="color"
                      value={object.color} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 w-12 p-1"
                    />
                    <Input 
                      value={object.color}
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 flex-1 font-mono text-xs"
                    />
                 </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-border/50" />

          {/* Transform */}
          <div className="space-y-4">
            
            {/* Position */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Move className="w-4 h-4" />
                <span>Position</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-red-500 font-bold">X</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.position[0]} 
                      onChange={(e) => handleVectorChange('position', 0, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-green-500 font-bold">Y</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.position[1]} 
                      onChange={(e) => handleVectorChange('position', 1, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-blue-500 font-bold">Z</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.position[2]} 
                      onChange={(e) => handleVectorChange('position', 2, e.target.value)}
                   />
                 </div>
              </div>
            </div>

            {/* Rotation */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Rotate3D className="w-4 h-4" />
                <span>Rotation</span>
              </div>
               <div className="grid grid-cols-3 gap-2">
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-red-500 font-bold">X</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.rotation[0]} 
                      onChange={(e) => handleVectorChange('rotation', 0, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-green-500 font-bold">Y</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.rotation[1]} 
                      onChange={(e) => handleVectorChange('rotation', 1, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-blue-500 font-bold">Z</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.rotation[2]} 
                      onChange={(e) => handleVectorChange('rotation', 2, e.target.value)}
                   />
                 </div>
              </div>
            </div>

            {/* Scale */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Maximize className="w-4 h-4" />
                <span>Scale</span>
              </div>
               <div className="grid grid-cols-3 gap-2">
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-red-500 font-bold">X</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.scale[0]} 
                      onChange={(e) => handleVectorChange('scale', 0, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-green-500 font-bold">Y</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.scale[1]} 
                      onChange={(e) => handleVectorChange('scale', 1, e.target.value)}
                   />
                 </div>
                 <div className="relative">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-blue-500 font-bold">Z</div>
                   <Input 
                      className="h-8 pl-5 font-mono text-xs text-right" 
                      value={object.scale[2]} 
                      onChange={(e) => handleVectorChange('scale', 2, e.target.value)}
                   />
                 </div>
              </div>
            </div>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
