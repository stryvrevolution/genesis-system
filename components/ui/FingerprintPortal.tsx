'use client';

import React from 'react'; // Au cas où
import { AnimatePresence, motion } from 'framer-motion';
// Vérifiez que le chemin est correct (sans le 's' à FingerprintSVG)
import { FingerprintSVG } from './FingerprintSVG';

type FingerprintPortalProps = {
  progress: number;
  activated: boolean;
  onClick: () => void;
};

export function FingerprintPortal({ progress, activated, onClick }: FingerprintPortalProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div 
          onClick={onClick}
          className={`transition-transform duration-300 ${activated ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'}`}
          style={{ width: '77px', height: '96px' }}
        >
          <FingerprintSVG 
            progress={progress} 
            activated={activated} 
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {activated && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-mono text-center select-none"
          >
            Initialiser le diagnostic
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
