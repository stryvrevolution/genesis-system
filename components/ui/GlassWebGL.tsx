'use client';

import { useEffect, useRef, useState } from 'react';
import { GlassWebGLEngine, GlassZones } from '@/lib/glassWebgl';

export default function GlassWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GlassWebGLEngine | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    // WebGL support check
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setIsSupported(false);
      return;
    }

    if (!canvasRef.current) return;

    // Initialize engine
    try {
      const engine = new GlassWebGLEngine(canvasRef.current);
      engineRef.current = engine;

      // Update zones function
      const updateZones = () => {
        const header = document.querySelector('.gs-header') as HTMLElement;
        const fingerprint = document.querySelector('#fingerprint') as HTMLElement;

        const zones: GlassZones = {
          headerRect: { x: 0, y: 0, w: 0, h: 0 },
          fingerprintCircle: { cx: 0, cy: 0, r: 0 },
        };

        if (header) {
          const rect = header.getBoundingClientRect();
          zones.headerRect = {
            x: rect.left,
            y: rect.top, // WebGL shader uses standard DOM coordinates
            w: rect.width,
            h: rect.height,
          };
        }

        if (fingerprint) {
          const rect = fingerprint.getBoundingClientRect();
          zones.fingerprintCircle = {
            cx: rect.left + rect.width / 2,
            cy: rect.top + rect.height / 2, // WebGL shader uses standard DOM coordinates
            r: rect.width / 2,
          };
        }

        engine.updateZones(zones);
      };

      // Scroll progress update
      const updateScrollProgress = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = Math.min(1, scrollY / docHeight);
        engine.setScrollProgress(progress);
      };

      // Throttle function
      let ticking = false;
      const throttledUpdate = () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateZones();
            updateScrollProgress();
            ticking = false;
          });
          ticking = true;
        }
      };

      // Initial update
      updateZones();
      updateScrollProgress();

      // Listeners
      window.addEventListener('scroll', throttledUpdate, { passive: true });
      window.addEventListener('resize', throttledUpdate);

        // Start render loop
      engine.start();

      // Cleanup
      return () => {
        window.removeEventListener('scroll', throttledUpdate);
        window.removeEventListener('resize', throttledUpdate);
        engine.dispose();
      };
    } catch (error) {
      console.warn('WebGL Glass Engine initialization failed:', error);
      setIsSupported(false);
    }
  }, []);

  if (!isSupported) {
    return null; // Fallback: no glass effect
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0, // Background layer
      }}
    />
  );
}




