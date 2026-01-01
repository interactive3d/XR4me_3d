import { useGLTF } from '@react-three/drei';
import { useSceneStore } from '../../store/useSceneStore';
import * as THREE from 'three';

interface GltfModelProps {
  id: string;
  url: string;
}

export function GltfModel({ id, url }: GltfModelProps) {
  const { scene } = useGLTF(url);
  
  // Clone the scene so we can have multiple instances of the same model
  const clone = scene.clone();
  
  // Enable shadows for all meshes in the model
  clone.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return <primitive object={clone} />;
}
