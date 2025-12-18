'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
// Vérifiez que le chemin est correct (sans le 's' à FingerprintSVG)
import { FingerprintSVG } from './FingerprintSVG';

type FingerprintPortalProps = {
  progress: number;
  activated: boolean;
  onClick: () => void;
};

export function FingerprintPortal({ progress, activated, onClick }: FingerprintPortalProps) {
  const [shakeKey, setShakeKey] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const handleClick = () => {
    if (activated) {
      onClick();
    } else {
      // Animation de secousse si non activé
      setShakeKey(prev => prev + 1);
      setIsShaking(true);
      setIsClicking(true);
      
      // Vibration subtile (si supportée)
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      
      // Réinitialiser l'état de secousse après l'animation
      setTimeout(() => {
        setIsShaking(false);
        setIsClicking(false);
      }, 600);
    }
  };

  // Animation de secousse aléatoire
  const shakeVariants = {
    shake: {
      x: [0, -8, 6, -5, 4, -3, 2, -1, 0],
      rotate: [0, -2, 1, -1, 0.5, -0.5, 0],
      transition: {
        duration: 0.4,
        ease: "easeInOut",
        times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 1]
      }
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div 
          onClick={handleClick}
          className={`relative ${activated ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-pointer'}`}
          style={{ width: '77px', height: '96px' }}
          key={shakeKey}
          variants={shakeVariants}
          animate={isShaking && !activated ? 'shake' : 'initial'}
        >
          <FingerprintSVG 
            progress={progress} 
            activated={activated}
            isClicking={isClicking && !activated}
          />
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {(activated || progress >= 0.99) && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-mono text-center select-none"
          >
            ACCÈS VALIDÉ
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
