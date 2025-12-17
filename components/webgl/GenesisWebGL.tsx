'use client';

import { useEffect, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useScrollProgress } from '@/lib/hooks/useScrollProgress';
import GlassPlane from './GlassPlane';

export default function GenesisWebGL() {
  const { progress, isComplete } = useScrollProgress();
  const [isClient, setIsClient] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    setWebglSupported(!!gl);
  }, []);

  if (!isClient || !webglSupported) return null;

  return (
    <Suspense fallback={null}>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0, 5], fov: 45 }}
          events={undefined}
          frameloop="always"
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
        >
          <GlassPlane scrollProgress={progress} isActive={isComplete} />
        </Canvas>
      </div>
    </Suspense>
  );
}




