import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/theme';

function CosmicInteractiveScene({
  pointerRef,
  accentHex,
  secondaryHex,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  accentHex: string;
  secondaryHex: string;
}) {
  const followerRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const lastScrollY = useRef(0);
  const scrollVelocity = useRef(0);

  const { viewport } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Measure scroll velocity for starfield warp effect
    const currentY = window.scrollY;
    const rawVel = (currentY - lastScrollY.current) * 0.015;
    lastScrollY.current = currentY;
    scrollVelocity.current = THREE.MathUtils.lerp(
      scrollVelocity.current,
      rawVel,
      Math.min(1, delta * 6)
    );

    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.025 + pointerRef.current.x * 0.08;
      starsRef.current.rotation.x = pointerRef.current.y * 0.06 + currentY * 0.0003;
      starsRef.current.position.z = THREE.MathUtils.lerp(
        starsRef.current.position.z,
        Math.min(4, Math.abs(scrollVelocity.current) * 1.4),
        Math.min(1, delta * 5)
      );
    }

    const targetX = (pointerRef.current.x * viewport.width) / 2;
    const targetY = (pointerRef.current.y * viewport.height) / 2;

    if (followerRef.current) {
      followerRef.current.position.x = THREE.MathUtils.lerp(
        followerRef.current.position.x,
        targetX,
        Math.min(1, delta * 6)
      );
      followerRef.current.position.y = THREE.MathUtils.lerp(
        followerRef.current.position.y,
        targetY,
        Math.min(1, delta * 6)
      );
      followerRef.current.rotation.x += delta * 0.95;
      followerRef.current.rotation.y += delta * 1.25;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z -= delta * 1.6;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 1.3;

    if (moonRef.current) {
      moonRef.current.position.x = Math.cos(t * 2.4) * 0.55;
      moonRef.current.position.y = Math.sin(t * 2.4) * 0.55;
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.25 + currentY * 0.001;
      knotRef.current.rotation.y = t * 0.35 + pointerRef.current.x * 0.5;
    }

    if (octaRef.current) {
      octaRef.current.rotation.y = -t * 0.4 + pointerRef.current.y * 0.5;
      octaRef.current.rotation.z = t * 0.25 + currentY * 0.001;
    }
  });

  return (
    <>
      <group ref={starsRef}>
        <Stars
          radius={26}
          depth={30}
          count={1200}
          factor={2.6}
          saturation={0.15}
          fade
          speed={0.8}
        />
      </group>

      {/* Cursor-Following 3D Drone + Rings + Orbiting Moon */}
      <group ref={followerRef} position={[0, 0, 1]}>
        <mesh>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={0.85}
            wireframe
          />
        </mesh>
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.36, 0.012, 12, 48]} />
          <meshBasicMaterial color={secondaryHex} transparent opacity={0.65} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[0, Math.PI / 4, 0]}>
          <torusGeometry args={[0.46, 0.008, 12, 48]} />
          <meshBasicMaterial color={accentHex} transparent opacity={0.4} />
        </mesh>
        <mesh ref={moonRef}>
          <octahedronGeometry args={[0.07, 0]} />
          <meshStandardMaterial
            color={secondaryHex}
            emissive={secondaryHex}
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      {/* Ambient Floating 3D Shapes */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh
          ref={knotRef}
          position={[-viewport.width * 0.36, viewport.height * 0.22, -2]}
        >
          <torusKnotGeometry args={[0.5, 0.14, 72, 12]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={0.65} floatIntensity={1.0}>
        <mesh
          ref={octaRef}
          position={[viewport.width * 0.38, -viewport.height * 0.26, -2.5]}
        >
          <dodecahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial
            color={secondaryHex}
            emissive={secondaryHex}
            emissiveIntensity={0.3}
            wireframe
            transparent
            opacity={0.24}
          />
        </mesh>
      </Float>
    </>
  );
}

export function Cursor3DLayer() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const { theme } = useTheme();

  useEffect(() => {
    const updatePoint = (clientX: number, clientY: number) => {
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(clientY / window.innerHeight) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => updatePoint(e.clientX, e.clientY);
    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) updatePoint(touch.clientX, touch.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[5, 5, 5]} intensity={1.3} color={theme.accentHex} />
        <Suspense fallback={null}>
          <CosmicInteractiveScene
            pointerRef={pointerRef}
            accentHex={theme.accentHoverHex}
            secondaryHex={theme.espressoHex}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
