import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type SceneMode = 'kinetic' | 'wireframe' | 'pulse';

interface HeroArtifactProps {
  mode: SceneMode;
  accentColor: string;
  onPulse?: () => void;
}

export function HeroArtifact({ mode, accentColor, onPulse }: HeroArtifactProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sat3Ref = useRef<THREE.Mesh>(null);
  const droneRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const pulseScaleRef = useRef(1);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smooth pointer parallax on the entire sculpture
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.35;
      const targetY = state.pointer.x * 0.45;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        Math.min(1, delta * 3.5)
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.1,
        Math.min(1, delta * 3.5)
      );
    }

    // Counter-rotating orbital rings
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.35 + 1.1;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.4;
      innerRingRef.current.rotation.y = Math.cos(t * 0.5) * 0.4;
    }

    // Orbiting 3D satellites
    if (sat1Ref.current) {
      sat1Ref.current.position.set(
        Math.cos(t * 0.9) * 2.35,
        Math.sin(t * 0.9) * 0.85,
        Math.sin(t * 0.9) * 2.1
      );
      sat1Ref.current.rotation.x += delta * 1.4;
      sat1Ref.current.rotation.y += delta * 1.1;
    }

    if (sat2Ref.current) {
      sat2Ref.current.position.set(
        Math.cos(-t * 0.7 + 2.1) * 2.0,
        Math.cos(t * 0.8) * 1.35,
        Math.sin(-t * 0.7 + 2.1) * 1.8
      );
      sat2Ref.current.rotation.y -= delta * 1.6;
      sat2Ref.current.rotation.z += delta * 0.9;
    }

    if (sat3Ref.current) {
      sat3Ref.current.position.set(
        Math.sin(t * 0.65) * 1.65,
        Math.sin(t * 1.1) * 1.9,
        Math.cos(t * 0.65) * 1.65
      );
      sat3Ref.current.rotation.x += delta * 1.2;
    }

    // In-canvas cursor-following 3D drone
    if (droneRef.current) {
      droneRef.current.position.x = THREE.MathUtils.lerp(
        droneRef.current.position.x,
        state.pointer.x * 2.2,
        Math.min(1, delta * 5)
      );
      droneRef.current.position.y = THREE.MathUtils.lerp(
        droneRef.current.position.y,
        state.pointer.y * 1.7,
        Math.min(1, delta * 5)
      );
      droneRef.current.rotation.y += delta * 2.0;
      droneRef.current.rotation.z += delta * 1.4;
    }

    // Decay click-pulse scale back to 1 (or hovered 1.08)
    const targetScale = hovered ? 1.08 : 1.0;
    pulseScaleRef.current = THREE.MathUtils.lerp(
      pulseScaleRef.current,
      targetScale,
      Math.min(1, delta * 6)
    );

    if (coreRef.current) {
      coreRef.current.scale.setScalar(pulseScaleRef.current);
    }
  });

  const handleClick = () => {
    pulseScaleRef.current = 1.26;
    onPulse?.();
  };

  const distortAmount = mode === 'pulse' ? 0.5 : mode === 'kinetic' ? 0.28 : 0.12;
  const speedAmount = mode === 'pulse' ? 3.4 : 1.6;

  return (
    <>
      <group ref={groupRef}>
        <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
          {/* Interactive Core Polyhedron */}
          <mesh
            ref={coreRef}
            onPointerOver={() => {
              setHovered(true);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = 'auto';
            }}
            onClick={handleClick}
          >
            <icosahedronGeometry args={[1.25, mode === 'wireframe' ? 1 : 4]} />
            <MeshDistortMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={hovered ? 0.5 : 0.25}
              roughness={0.16}
              metalness={0.85}
              distort={distortAmount}
              speed={speedAmount}
              wireframe={mode === 'wireframe'}
            />
          </mesh>

          {/* Outer Architectural Wireframe Cage */}
          <mesh scale={1.65}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
              color={accentColor}
              wireframe
              transparent
              opacity={hovered ? 0.38 : 0.16}
            />
          </mesh>

          {/* Orbital Ring 1 */}
          <mesh ref={outerRingRef}>
            <torusGeometry args={[2.3, 0.015, 16, 120]} />
            <meshStandardMaterial
              color="#e4e4e7"
              emissive={accentColor}
              emissiveIntensity={0.35}
              transparent
              opacity={0.5}
            />
          </mesh>

          {/* Orbital Ring 2 */}
          <mesh ref={innerRingRef} rotation={[0.7, 0.5, 0]}>
            <torusGeometry args={[1.9, 0.012, 16, 100]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.5}
              transparent
              opacity={0.4}
            />
          </mesh>
        </Float>

        {/* Orbiting 3D Satellite Objects */}
        <mesh ref={sat1Ref}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={accentColor}
            emissiveIntensity={0.7}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={sat2Ref}>
          <torusKnotGeometry args={[0.14, 0.045, 48, 8]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.5}
            wireframe
          />
        </mesh>

        <mesh ref={sat3Ref}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial
            color="#e4e4e7"
            emissive="#a78bfa"
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>

        {/* Ambient Floating Particles */}
        <Sparkles
          count={85}
          scale={7.2}
          size={1.9}
          speed={0.4}
          opacity={0.6}
          color={accentColor}
        />
      </group>

      {/* Cursor-Chasing 3D Drone inside Hero Stage */}
      <mesh ref={droneRef} position={[0, 0, 1.9]}>
        <tetrahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={accentColor}
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>
    </>
  );
}
