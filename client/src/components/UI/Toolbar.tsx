import { Box, Circle, Square, Trash2, Github, Settings, Move, Rotate3D, Maximize, Video, Save, Upload, FileJson, FolderOpen, Cloud, LogOut, User } from 'lucide-react';
import { useSceneStore } from '../../store/useSceneStore';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from '@/hooks/use-toast';
import { useRef, useState } from 'react';
import { CloudSaveDialog } from './CloudSaveDialog';

export function Toolbar() {
  const [cloudDialogOpen, setCloudDialogOpen] = useState(false);
  const { user, logout } = useAuth();
  const addObject = useSceneStore((state) => state.addObject);
  const selectedId = useSceneStore((state) => state.selectedId);
  const removeObject = useSceneStore((state) => state.removeObject);
  const transformMode = useSceneStore((state) => state.transformMode);
  const setTransformMode = useSceneStore((state) => state.setTransformMode);
  const requestView = useSceneStore((state) => state.requestView);
  const serialize = useSceneStore((state) => state.serialize);
  const loadScene = useSceneStore((state) => state.loadScene);
  const resetScene = useSceneStore((state) => state.resetScene);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const json = serialize();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scene-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Scene Saved", description: "Scene downloaded successfully." });
  };

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        loadScene(content);
        toast({ title: "Scene Loaded", description: "Scene loaded successfully." });
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="h-14 border-b bg-card flex items-center px-4 justify-between select-none">
      <div className="flex items-center gap-2">
        <div className="font-bold text-xl tracking-tighter mr-4 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
          XR4.me
        </div>
        
        <Separator orientation="vertical" className="h-6 mx-2" />
        
        {/* File Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
             <Button variant="ghost" size="icon" title="File">
              <FileJson className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
             <DropdownMenuLabel>Project</DropdownMenuLabel>
             <DropdownMenuSeparator />
             <DropdownMenuItem onClick={() => setCloudDialogOpen(true)}>
               <Cloud className="w-4 h-4 mr-2" /> Cloud Storage
             </DropdownMenuItem>
             <DropdownMenuSeparator />
             <DropdownMenuItem onClick={handleSave}>
               <Save className="w-4 h-4 mr-2" /> Export JSON
             </DropdownMenuItem>
             <DropdownMenuItem onClick={handleLoadClick}>
               <FolderOpen className="w-4 h-4 mr-2" /> Import JSON
             </DropdownMenuItem>
             <DropdownMenuSeparator />
             <DropdownMenuItem onClick={() => {
               if(confirm("Are you sure you want to clear the scene?")) resetScene();
             }} className="text-destructive">
               <Trash2 className="w-4 h-4 mr-2" /> Clear Scene
             </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        {/* Hidden File Input */}
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept=".json" 
          onChange={handleFileChange} 
        />

        <Separator orientation="vertical" className="h-6 mx-2" />
        
        {/* Tools */}
        <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-md">
           <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", transformMode === 'translate' && "bg-primary text-primary-foreground hover:bg-primary/90")}
            onClick={() => setTransformMode('translate')} 
            title="Translate (W)"
           >
            <Move className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", transformMode === 'rotate' && "bg-primary text-primary-foreground hover:bg-primary/90")}
            onClick={() => setTransformMode('rotate')} 
            title="Rotate (E)"
          >
            <Rotate3D className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", transformMode === 'scale' && "bg-primary text-primary-foreground hover:bg-primary/90")}
            onClick={() => setTransformMode('scale')} 
            title="Scale (R)"
          >
            <Maximize className="w-4 h-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6 mx-2" />

        {/* View Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" title="Camera Views">
              <Video className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>View Presets</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => requestView([0, 0, 10], [0, 0, 0])}>
              Front
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => requestView([0, 10, 0], [0, 0, 0])}>
              Top
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => requestView([10, 0, 0], [0, 0, 0])}>
              Side
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => requestView([5, 5, 5], [0, 0, 0])}>
              Perspective
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator orientation="vertical" className="h-6 mx-2" />

        {/* Add Objects */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => addObject('box')} title="Add Box">
            <Box className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => addObject('sphere')} title="Add Sphere">
            <Circle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => addObject('plane')} title="Add Plane">
            <Square className="w-5 h-5" />
          </Button>
        </div>
        
        <Separator orientation="vertical" className="h-6 mx-2" />
        
        <Button 
          variant="ghost" 
          size="icon" 
          disabled={!selectedId}
          onClick={() => selectedId && removeObject(selectedId)}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
          title="Delete Selected"
        >
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
         {user && (
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="sm" className="gap-2">
                 <User className="w-4 h-4" />
                 <span className="hidden sm:inline">{user.email || 'User'}</span>
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end">
               <DropdownMenuLabel>My Account</DropdownMenuLabel>
               <DropdownMenuSeparator />
               <DropdownMenuItem onClick={() => logout()}>
                 <LogOut className="w-4 h-4 mr-2" />
                 Logout
               </DropdownMenuItem>
             </DropdownMenuContent>
           </DropdownMenu>
         )}
         
         <Button variant="ghost" size="sm" className="gap-2">
           <Github className="w-4 h-4" />
           <span className="hidden sm:inline">GitHub</span>
         </Button>
      </div>

      <CloudSaveDialog open={cloudDialogOpen} onOpenChange={setCloudDialogOpen} />
    </div>
  );
}
