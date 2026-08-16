import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import DroneModel from './DroneModel';

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

/**
 * Transparent 3D layer for the hero — drone floats right-of-center on
 * desktop, centered and scaled down on mobile. Rendered over the 2D
 * star canvas with an alpha (transparent) background.
 */
export default function HeroDroneScene() {
  const mobile = useIsMobile();
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0.3, 5.4], fov: 42 }}
      dpr={[1, 2]}
      className="pointer-events-none"
    >
      <fog attach="fog" args={['#0A0E1A', 6, 11]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#cfe8ff" />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#38BDF8" />
      <group position={mobile ? [0, -1.1, 0] : [1.75, 0.15, 0]}>
        <DroneModel scale={mobile ? 0.7 : 1.05} pointerTilt showSpotlight propSpeed={22} />
      </group>
    </Canvas>
  );
}
