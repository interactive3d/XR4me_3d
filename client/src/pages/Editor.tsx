import { useEffect } from 'react';
import { Toolbar } from '@/components/UI/Toolbar';
import { SceneTree } from '@/components/UI/SceneTree';
import { PropertiesPanel } from '@/components/UI/PropertiesPanel';
import SceneCanvas from '@/components/Scene/SceneCanvas';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Editor() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useAutoSave();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation('/');
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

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
