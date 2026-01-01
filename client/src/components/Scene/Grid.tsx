import { Grid as DreiGrid } from '@react-three/drei';

export function Grid() {
  return (
    <DreiGrid
      position={[0, -0.01, 0]}
      args={[20, 20]}
      cellColor="#444"
      sectionColor="#666"
      cellThickness={1}
      sectionThickness={1.5}
      fadeDistance={20}
      infiniteGrid
    />
  );
}
