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

  // Compute scroll fraction just before entering the footer section
  // The button should activate when all paths are blue, just before reaching the footer
  useEffect(() => {
    const computeTarget = () => {
      const footer = document.querySelector('footer') as HTMLElement | null;
      if (!footer) return;

      const rect = footer.getBoundingClientRect();
      const footerTop = rect.top + window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, documentHeight - viewportHeight);

      // Target just before the footer enters the viewport
      // This is when all paths should be blue and the button should activate
      const targetScroll = Math.max(0, footerTop - viewportHeight * 0.3);
      const targetProgress = Math.min(1, targetScroll / maxScroll);
      targetProgressRef.current = targetProgress || 0.9;
    };

    computeTarget();
    window.addEventListener('resize', computeTarget);
    // Also recompute when DOM might change
    const observer = new MutationObserver(computeTarget);
    observer.observe(document.body, { childList: true, subtree: true });
    
    return () => {
      window.removeEventListener('resize', computeTarget);
      observer.disconnect();
    };
  }, []);

  const clampedProgress = useMemo(() => {
    if (scanUnlocked) {
      lastProgressRef.current = 1;
      return 1;
    }

    const target = targetProgressRef.current || 1;
    const minStart = progress > 0 ? 0.01 : 0; // kick off at 1% on first scroll
    let mapped = minStart;

    // All paths should be blue (100%) just before entering the footer section
    // So we reach 100% at the target (just before footer)
    if (progress <= target) {
      const normalized = Math.min(1, Math.max(0, progress / target));
      mapped = minStart + normalized * (1 - minStart); // reach 100% at target
    } else {
      mapped = 1; // already past target, all paths are blue
    }

    const next = Math.min(1, mapped);
    const capped = Math.max(lastProgressRef.current, next); // never decrease
    lastProgressRef.current = capped;
    return capped;
  }, [progress, scanUnlocked]);

  useEffect(() => {
    // Activate when all paths are blue (progress = 1), just before entering the footer section
    if (!scanUnlocked && clampedProgress >= 0.99) {
      setScanUnlocked(true);
      lastProgressRef.current = 1;
    }
  }, [clampedProgress, scanUnlocked]);

  const handleClick = () => {
    if (!scanUnlocked) return;
    router.push('/genesis-lab');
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

