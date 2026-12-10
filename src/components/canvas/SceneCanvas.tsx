import { Suspense, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

interface SceneCanvasProps {
  children: ReactNode;
  className?: string;
}

export function SceneCanvas({ children, className = '' }: SceneCanvasProps) {
  return (
    <div className={`w-full h-full cursor-grab active:cursor-grabbing ${className}`}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 4]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-5, -4, -3]} intensity={1.2} color="#22d3ee" />
        <pointLight position={[4, -3, 3]} intensity={0.9} color="#a78bfa" />
        <Suspense fallback={null}>{children}</Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>
    </div>
  );
}
