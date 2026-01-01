import { useState } from 'react';
import { useScenes } from '@/hooks/useScenes';
import { useSceneStore } from '../../store/useSceneStore';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Trash2, Cloud } from 'lucide-react';
import type { Scene } from '@shared/schema';

interface CloudSaveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CloudSaveDialog({ open, onOpenChange }: CloudSaveDialogProps) {
  const [sceneName, setSceneName] = useState('My Scene');
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const serialize = useSceneStore((state) => state.serialize);
  const loadScene = useSceneStore((state) => state.loadScene);
  const { scenes, isLoading, createScene, updateScene, deleteScene, isCreating, isUpdating, isDeleting } = useScenes();

  const handleSave = () => {
    const data = serialize();
    const parsedData = JSON.parse(data);
    
    if (selectedScene) {
      // Update existing scene
      updateScene({ 
        id: selectedScene.id, 
        data: { 
          name: sceneName, 
          data: parsedData 
        } 
      });
    } else {
      // Create new scene
      createScene({ 
        userId: '', // Will be set by backend from auth token
        name: sceneName, 
        data: parsedData 
      });
    }
    
    onOpenChange(false);
    setSelectedScene(null);
  };

  const handleLoad = (scene: Scene) => {
    const jsonString = JSON.stringify(scene.data);
    loadScene(jsonString);
    onOpenChange(false);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this scene?')) {
      deleteScene(id);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-primary" />
            Cloud Storage
          </DialogTitle>
          <DialogDescription>
            Save your current scene or load a previously saved scene from the cloud.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Save Section */}
          <div className="space-y-3">
            <Label htmlFor="scene-name">Scene Name</Label>
            <Input
              id="scene-name"
              value={sceneName}
              onChange={(e) => setSceneName(e.target.value)}
              placeholder="Enter scene name"
            />
            <Button 
              onClick={handleSave} 
              className="w-full" 
              disabled={isCreating || isUpdating || !sceneName.trim()}
            >
              {(isCreating || isUpdating) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {selectedScene ? 'Update Scene' : 'Save as New'}
            </Button>
          </div>

          <div className="h-px bg-border" />

          {/* Load Section */}
          <div className="space-y-2">
            <Label>Saved Scenes</Label>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : scenes.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No saved scenes yet
              </div>
            ) : (
              <ScrollArea className="h-[200px] border rounded-md">
                <div className="p-2 space-y-1">
                  {scenes.map((scene) => (
                    <div
                      key={scene.id}
                      className="flex items-center justify-between p-3 hover:bg-accent rounded-md cursor-pointer group"
                      onClick={() => handleLoad(scene)}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{scene.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(scene.updatedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={(e) => handleDelete(scene.id, e)}
                        disabled={isDeleting}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
