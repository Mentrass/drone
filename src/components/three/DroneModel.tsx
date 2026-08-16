import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

interface DroneModelProps {
  scale?: number;
  /** Slow continuous yaw rotation (rad/s). 0 disables. */
  autoRotateSpeed?: number;
  /** Tilt/parallax toward the window pointer. */
  pointerTilt?: boolean;
  /** Amber spotlight cone under the body. */
  showSpotlight?: boolean;
  /** Rotor spin speed in rad/s. */
  propSpeed?: number;
}

const ARM_ANGLES = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
const ARM_RADIUS = 0.78;

export default function DroneModel({
  scale = 1,
  autoRotateSpeed = 0,
  pointerTilt = true,
  showSpotlight = true,
  propSpeed = 20,
}: DroneModelProps) {
  const reducedMotion = useReducedMotion();
  const root = useRef<THREE.Group>(null);
  const rotorRefs = useRef<(THREE.Group | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!pointerTilt || reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [pointerTilt, reducedMotion]);

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // Rotor spin — alternating direction per rotor
    const speed = reducedMotion ? 0 : propSpeed;
    rotorRefs.current.forEach((r, i) => {
      if (r) r.rotation.y += (i % 2 === 0 ? 1 : -1) * speed * delta;
    });

    // Gentle float + sway
    const bob = reducedMotion ? 0 : Math.sin(t * 1.3) * 0.12;
    const swayZ = reducedMotion ? 0 : Math.sin(t * 0.8) * 0.03;
    g.position.y = bob;

    // Pointer parallax — lerp toward normalized mouse position
    const targetX = pointerTilt && !reducedMotion ? pointer.current.y * 0.18 : 0;
    const targetZ = (pointerTilt && !reducedMotion ? -pointer.current.x * 0.22 : 0) + swayZ;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.06);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, targetZ, 0.06);

    if (autoRotateSpeed !== 0 && !reducedMotion) {
      g.rotation.y += autoRotateSpeed * delta;
    } else {
      // Idle yaw drift for the hero drone
      const targetY = pointerTilt && !reducedMotion ? pointer.current.x * 0.35 : 0;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.05);
    }
  });

  return (
    <group ref={root} scale={scale}>
      {/* Central body — flattened sphere */}
      <mesh scale={[1.5, 0.42, 1.05]}>
        <sphereGeometry args={[0.5, 48, 32]} />
        <meshStandardMaterial color="#16233a" metalness={0.65} roughness={0.35} />
      </mesh>
      {/* Top canopy */}
      <mesh position={[0, 0.16, -0.05]} scale={[1.0, 0.4, 0.72]}>
        <sphereGeometry args={[0.34, 32, 24]} />
        <meshStandardMaterial color="#0d1626" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Canopy accent stripe */}
      <mesh position={[0, 0.16, -0.05]} scale={[1.02, 0.18, 0.74]}>
        <sphereGeometry args={[0.34, 32, 24]} />
        <meshStandardMaterial color="#38BDF8" metalness={0.4} roughness={0.4} emissive="#38BDF8" emissiveIntensity={0.25} />
      </mesh>

      {/* Arms + motors + rotors + LEDs */}
      {ARM_ANGLES.map((angle, i) => {
        const ax = Math.cos(angle) * ARM_RADIUS;
        const az = Math.sin(angle) * ARM_RADIUS;
        return (
          <group key={i}>
            {/* Arm */}
            <mesh position={[ax * 0.55, 0.02, az * 0.55]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[ARM_RADIUS * 0.95, 0.06, 0.11]} />
              <meshStandardMaterial color="#101a2c" metalness={0.6} roughness={0.4} />
            </mesh>
            {/* Motor */}
            <mesh position={[ax, 0.08, az]}>
              <cylinderGeometry args={[0.085, 0.1, 0.16, 24]} />
              <meshStandardMaterial color="#1a2740" metalness={0.75} roughness={0.3} />
            </mesh>
            {/* Rotor (spins) */}
            <group
              ref={el => {
                rotorRefs.current[i] = el;
              }}
              position={[ax, 0.19, az]}
            >
              <mesh>
                <boxGeometry args={[0.78, 0.015, 0.055]} />
                <meshStandardMaterial color="#233148" metalness={0.5} roughness={0.45} />
              </mesh>
              <mesh rotation={[0, Math.PI / 2, 0]}>
                <boxGeometry args={[0.78, 0.015, 0.055]} />
                <meshStandardMaterial color="#233148" metalness={0.5} roughness={0.45} />
              </mesh>
              {/* Motion-blur disc */}
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.42, 32]} />
                <meshBasicMaterial color="#38BDF8" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
              {/* Hub */}
              <mesh>
                <cylinderGeometry args={[0.045, 0.045, 0.05, 16]} />
                <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.6} />
              </mesh>
            </group>
            {/* Amber LED at arm tip */}
            <mesh position={[ax * 1.02, 0.02, az * 1.02]}>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshStandardMaterial color="#000000" emissive="#F59E0B" emissiveIntensity={3.5} />
            </mesh>
          </group>
        );
      })}

      {/* Gimbal + camera */}
      <group position={[0, -0.26, 0.32]}>
        <mesh>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshStandardMaterial color="#0d1626" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Lens barrel pointing forward-down */}
        <mesh position={[0, -0.02, 0.12]} rotation={[Math.PI / 2.6, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.085, 0.14, 24]} />
          <meshStandardMaterial color="#05070d" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Lens glass */}
        <mesh position={[0, -0.065, 0.175]} rotation={[Math.PI / 2.6, 0, 0]}>
          <circleGeometry args={[0.055, 24]} />
          <meshStandardMaterial color="#0A0E1A" emissive="#38BDF8" emissiveIntensity={0.8} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Amber glow under the body */}
      <pointLight position={[0, -0.45, 0]} color="#F59E0B" intensity={2.4} distance={3.2} />

      {/* Downward spotlight cone */}
      {showSpotlight && (
        <mesh position={[0, -1.15, 0]}>
          <coneGeometry args={[0.85, 1.5, 32, 1, true]} />
          <meshBasicMaterial
            color="#F59E0B"
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  );
}
