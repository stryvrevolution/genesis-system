'use client';

import { useScrollProgress } from '@/lib/hooks/useScrollProgress';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FingerprintPortal } from './FingerprintPortal';

export function FingerprintDock() {
  const router = useRouter();
  const { progress } = useScrollProgress();
  const [scanUnlocked, setScanUnlocked] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const lastProgressRef = useRef(0);
  const targetProgressRef = useRef(0.9);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Compute scroll fraction at which the target paragraph enters view
  useEffect(() => {
    const computeTarget = () => {
      const el = document.querySelector(
        'p.font-sans.text-sm.text-gray-400.font-light.leading-relaxed.mt-2'
      ) as HTMLElement | null;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const absoluteY = rect.top + window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, documentHeight - viewportHeight);

      // Target when the paragraph is near the upper viewport
      const targetScroll = Math.max(0, absoluteY - viewportHeight * 0.8);
      const targetProgress = Math.min(1, targetScroll / maxScroll);
      targetProgressRef.current = targetProgress || 0.9;
    };

    computeTarget();
    window.addEventListener('resize', computeTarget);
    return () => window.removeEventListener('resize', computeTarget);
  }, []);

  const clampedProgress = useMemo(() => {
    if (scanUnlocked) {
      lastProgressRef.current = 1;
      return 1;
    }

    const target = targetProgressRef.current || 1;
    const minStart = progress > 0 ? 0.01 : 0; // kick off at 1% on first scroll
    let mapped = minStart;

    // Define an earlier completion point so the final halo/activation happens before absolute bottom
    const completion = Math.min(1, target + 0.15);

    if (progress <= target) {
      const normalized = Math.min(1, Math.max(0, progress / target));
      mapped = minStart + normalized * (0.95 - minStart); // reach 95% at target
    } else if (progress < completion) {
      const remaining = Math.min(
        1,
        Math.max(0, (progress - target) / Math.max(1e-4, completion - target))
      );
      mapped = 0.95 + remaining * 0.05; // finish to 100% a bit before the bottom
    } else {
      mapped = 1;
    }

    const next = Math.min(1, mapped);
    const capped = Math.max(lastProgressRef.current, next); // never decrease
    lastProgressRef.current = capped;
    return capped;
  }, [progress, scanUnlocked]);

  useEffect(() => {
    if (!scanUnlocked && clampedProgress >= 0.999) {
      setScanUnlocked(true);
      lastProgressRef.current = 1;
    }
  }, [clampedProgress, scanUnlocked]);

  const handleClick = () => {
    if (!scanUnlocked) return;
    router.push('/genesis-diagnostic');
  };

  if (!isClient) return null;

  return (
    <FingerprintPortal
      progress={clampedProgress}
      activated={scanUnlocked}
      onClick={handleClick}
    />
  );
}

