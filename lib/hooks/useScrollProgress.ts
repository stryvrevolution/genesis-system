'use client';

import { useEffect, useState, useCallback } from 'react';

export interface ScrollProgress {
  progress: number; // 0..1
  isComplete: boolean; // true when progress >= 0.995
}

export function useScrollProgress(): ScrollProgress {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const updateProgress = useCallback(() => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = documentHeight - viewportHeight;

    if (maxScroll <= 0) {
      setProgress(1);
      setIsComplete(true);
      document.documentElement.style.setProperty('--scroll', '1');
      document.documentElement.style.setProperty('--lg-scale', '18');
      document.documentElement.style.setProperty('--lg-turbulence', '0.012');
      return;
    }

    const newProgress = Math.max(0, Math.min(1, scrollY / maxScroll));
    setProgress(newProgress);
    setIsComplete(newProgress >= 0.995);

    // CSS vars for refraction dynamics
    const scale = 8 + newProgress * 10; // 8 -> 18
    const turb = 0.006 + newProgress * 0.006; // 0.006 -> 0.012
    document.documentElement.style.setProperty('--scroll', newProgress.toString());
    document.documentElement.style.setProperty('--lg-scale', scale.toFixed(3));
    document.documentElement.style.setProperty('--lg-turbulence', turb.toFixed(4));
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial calculation
    updateProgress();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, [updateProgress]);

  return { progress, isComplete };
}




