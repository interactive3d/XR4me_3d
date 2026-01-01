import { useRef, useEffect } from 'react';
import { useSceneStore } from '../../store/useSceneStore';
import { ThreeEvent } from '@react-three/fiber';
import { TransformControls } from '@react-three/drei';
import * as THREE from 'three';
import { GltfModel } from './GltfModel';

interface SceneObjectProps {
  id: string;
}

export function SceneObject({ id }: SceneObjectProps) {
  const object = useSceneStore((state) => state.objects[id]);
  const selectedId = useSceneStore((state) => state.selectedId);
  const selectObject = useSceneStore((state) => state.selectObject);
  const updateObject = useSceneStore((state) => state.updateObject);
  const transformMode = useSceneStore((state) => state.transformMode);
  
  const meshRef = useRef<THREE.Mesh>(null);

  const isSelected = selectedId === id;

  if (!object || !object.visible) return null;

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectObject(id);
  };

  const { type, position, rotation, scale, color, url } = object;

  const handleTransformEnd = () => {
    if (meshRef.current) {
      updateObject(id, {
        position: [meshRef.current.position.x, meshRef.current.position.y, meshRef.current.position.z],
        rotation: [meshRef.current.rotation.x, meshRef.current.rotation.y, meshRef.current.rotation.z],
        scale: [meshRef.current.scale.x, meshRef.current.scale.y, meshRef.current.scale.z],
      });
    }
  };

  // Determine geometry/material for primitives
  const isPrimitive = type === 'box' || type === 'sphere' || type === 'plane';

  return (
    <>
      {isSelected && (
        <TransformControls
          object={meshRef as any}
          mode={transformMode}
          onMouseUp={handleTransformEnd}
          size={1}
        />
      )}
      
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        scale={scale}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        {type === 'box' && <boxGeometry args={[1, 1, 1]} />}
        {type === 'sphere' && <sphereGeometry args={[0.5, 32, 32]} />}
        {type === 'plane' && <planeGeometry args={[5, 5]} />}
        
        {isPrimitive && (
          <meshStandardMaterial 
            color={color} 
            emissive={isSelected ? '#444' : '#000'}
            roughness={0.5}
            metalness={0.5}
            side={THREE.DoubleSide}
          />
        )}

        {type === 'gltf' && url && (
           <GltfModel id={id} url={url} />
        )}

        {isSelected && isPrimitive && (
          <lineSegments>
            <edgesGeometry args={[
              type === 'box' ? new THREE.BoxGeometry(1, 1, 1) :
              type === 'sphere' ? new THREE.SphereGeometry(0.5, 32, 32) :
              new THREE.PlaneGeometry(5, 5)
            ]} />
            <lineBasicMaterial color="white" />
          </lineSegments>
        )}
        
        {/* For GLTF selection box */}
        {isSelected && type === 'gltf' && (
           <boxHelper args={[meshRef.current as any, 0xffff00]} />
        )}
      </mesh>
    </>
  );
}
