import { create } from 'zustand';
import * as THREE from 'three';

export type SceneObject = {
  id: string;
  type: 'box' | 'sphere' | 'plane' | 'group' | 'gltf';
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  visible: boolean;
  children?: string[]; // IDs of children
  parent?: string | null;
  url?: string; // For GLTF models
};

export type ViewRequest = {
  position: [number, number, number];
  target: [number, number, number];
};

interface SceneState {
  objects: Record<string, SceneObject>;
  rootIds: string[]; // Top level objects
  selectedId: string | null;
  transformMode: 'translate' | 'rotate' | 'scale';
  viewRequest: ViewRequest | null;
  
  addObject: (type: SceneObject['type'], url?: string) => void;
  removeObject: (id: string) => void;
  selectObject: (id: string | null) => void;
  updateObject: (id: string, updates: Partial<SceneObject>) => void;
  setTransformMode: (mode: 'translate' | 'rotate' | 'scale') => void;
  requestView: (position: [number, number, number], target: [number, number, number]) => void;
  clearViewRequest: () => void;
  
  serialize: () => string;
  loadScene: (json: string) => void;
  resetScene: () => void;
}

export const useSceneStore = create<SceneState>((set, get) => ({
  objects: {},
  rootIds: [],
  selectedId: null,
  transformMode: 'translate',
  viewRequest: null,

  addObject: (type, url) => set((state) => {
    const id = THREE.MathUtils.generateUUID();
    
    // Default rotation: Plane should be flat on ground (-90deg X)
    const rotation: [number, number, number] = type === 'plane' 
      ? [-Math.PI / 2, 0, 0] 
      : [0, 0, 0];

    const name = type === 'gltf' 
      ? 'Model' 
      : `${type.charAt(0).toUpperCase() + type.slice(1)} ${Object.keys(state.objects).length + 1}`;

    const newObject: SceneObject = {
      id,
      type,
      name,
      position: [0, 0.5, 0], // Default spawn
      rotation,
      scale: [1, 1, 1],
      color: type === 'plane' ? '#808080' : '#4287f5', // Gray for plane, Blue for others
      visible: true,
      parent: null,
      url,
    };

    return {
      objects: { ...state.objects, [id]: newObject },
      rootIds: [...state.rootIds, id],
      selectedId: id, // Auto select
    };
  }),

  removeObject: (id) => set((state) => {
    const { [id]: removed, ...remainingObjects } = state.objects;
    const remainingRoots = state.rootIds.filter(rootId => rootId !== id);
    if (removed?.url) {
      URL.revokeObjectURL(removed.url);
    }
    return {
      objects: remainingObjects,
      rootIds: remainingRoots,
      selectedId: state.selectedId === id ? null : state.selectedId,
    };
  }),

  selectObject: (id) => set({ selectedId: id }),

  updateObject: (id, updates) => set((state) => ({
    objects: {
      ...state.objects,
      [id]: { ...state.objects[id], ...updates },
    },
  })),

  setTransformMode: (mode) => set({ transformMode: mode }),
  
  requestView: (position, target) => set({ viewRequest: { position, target } }),
  clearViewRequest: () => set({ viewRequest: null }),
  
  serialize: () => {
    const state = get();
    // We only need objects and rootIds
    const data = {
      objects: state.objects,
      rootIds: state.rootIds,
      version: 1
    };
    return JSON.stringify(data, null, 2);
  },
  
  loadScene: (json) => {
    try {
      const data = JSON.parse(json);
      if (data.version === 1 && data.objects && data.rootIds) {
        // Clean up existing URLs
        const currentObjects = get().objects;
        Object.values(currentObjects).forEach(obj => {
          if (obj.url) URL.revokeObjectURL(obj.url);
        });

        set({
          objects: data.objects,
          rootIds: data.rootIds,
          selectedId: null
        });
      }
    } catch (e) {
      console.error("Failed to load scene", e);
    }
  },
  
  resetScene: () => {
      const currentObjects = get().objects;
      Object.values(currentObjects).forEach(obj => {
        if (obj.url) URL.revokeObjectURL(obj.url);
      });
      set({ objects: {}, rootIds: [], selectedId: null });
  }
}));
