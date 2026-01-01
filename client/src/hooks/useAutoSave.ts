import { useEffect } from 'react';
import { useSceneStore } from '../store/useSceneStore';
import { useToast } from '@/hooks/use-toast';

export function useAutoSave() {
  const serialize = useSceneStore((state) => state.serialize);
  const loadScene = useSceneStore((state) => state.loadScene);
  const { toast } = useToast();

  // Load on mount
  useEffect(() => {
    const saved = localStorage.getItem('xr4me-autosave');
    if (saved) {
      loadScene(saved);
      toast({
        title: "Scene Restored",
        description: "Your previous session has been restored.",
        duration: 3000,
      });
    }
  }, [loadScene, toast]);

  // Save on change (debounced)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const data = serialize();
      localStorage.setItem('xr4me-autosave', data);
      console.log('Auto-saved scene');
    }, 2000); // 2 seconds debounce

    return () => clearTimeout(timeout);
  }, [serialize, useSceneStore.getState().objects]); // subscribe to objects changes
}
