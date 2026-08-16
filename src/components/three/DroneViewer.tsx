import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import DroneModel from './DroneModel';

/**
 * Interactive viewer for the Tech section — slow auto-rotation plus
 * drag-to-rotate (zoom and pan disabled).
 */
export default function DroneViewer() {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0.6, 4.4], fov: 40 }}
      dpr={[1, 2]}
    >
      <fog attach="fog" args={['#0A0E1A', 6, 12]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#cfe8ff" />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#38BDF8" />
      <Stars radius={18} depth={12} count={1200} factor={2.5} saturation={0} fade speed={0.6} />
      <DroneModel scale={1.15} autoRotateSpeed={0.45} pointerTilt={false} showSpotlight propSpeed={18} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
