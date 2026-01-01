import { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useSceneStore } from '../../store/useSceneStore';
import { SceneObject } from './SceneObject';
import { Grid } from './Grid';
import gsap from 'gsap';

function CameraController() {
  const { camera, controls } = useThree();
  const viewRequest = useSceneStore((state) => state.viewRequest);
  const clearViewRequest = useSceneStore((state) => state.clearViewRequest);

  useEffect(() => {
    if (viewRequest && controls) {
      const target = viewRequest.target;
      const position = viewRequest.position;

      // Animate Camera Position
      gsap.to(camera.position, {
        x: position[0],
        y: position[1],
        z: position[2],
        duration: 1,
        ease: 'power2.inOut',
      });

      // Animate OrbitControls Target
      // @ts-ignore - controls is OrbitControls
      gsap.to(controls.target, {
        x: target[0],
        y: target[1],
        z: target[2],
        duration: 1,
        ease: 'power2.inOut',
        onUpdate: () => {
           // @ts-ignore
           controls.update();
        }
      });

      clearViewRequest();
    }
  }, [viewRequest, camera, controls, clearViewRequest]);

  return null;
}

function KeyboardShortcuts() {
  const setTransformMode = useSceneStore((state) => state.setTransformMode);
  const removeObject = useSceneStore((state) => state.removeObject);
  const selectedId = useSceneStore((state) => state.selectedId);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'w':
          setTransformMode('translate');
          break;
        case 'e':
          setTransformMode('rotate');
          break;
        case 'r':
          setTransformMode('scale');
          break;
        case 'backspace':
        case 'delete':
          if (selectedId) removeObject(selectedId);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setTransformMode, removeObject, selectedId]);

  return null;
}

function DragDropHandler() {
  const addObject = useSceneStore((state) => state.addObject);

  useEffect(() => {
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (file.name.toLowerCase().endsWith('.glb') || file.name.toLowerCase().endsWith('.gltf')) {
          const url = URL.createObjectURL(file);
          addObject('gltf', url);
        }
      }
    };

    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('drop', handleDrop);
    };
  }, [addObject]);

  return null;
}

export default function SceneCanvas() {
  const rootIds = useSceneStore((state) => state.rootIds);
  const selectObject = useSceneStore((state) => state.selectObject);

  return (
    <div className="w-full h-full bg-black relative">
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        shadows
        onPointerMissed={() => selectObject(null)}
      >
        <color attach="background" args={['#1a1a1a']} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Environment preset="city" />

        <Grid />
        <OrbitControls makeDefault />
        <CameraController />

        {rootIds.map((id) => (
          <SceneObject key={id} id={id} />
        ))}
        
        <KeyboardShortcuts />
        <DragDropHandler />
      </Canvas>
      
      <div className="absolute top-4 left-4 text-white/50 text-xs pointer-events-none select-none font-mono">
        <p>Drag & Drop .GLB/.GLTF files</p>
        <p>W - Translate | E - Rotate | R - Scale</p>
        <p>Del - Delete</p>
      </div>
    </div>
  );
}
