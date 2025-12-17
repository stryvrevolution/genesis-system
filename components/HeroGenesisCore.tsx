'use client';

/**
 * HeroGenesisCore
 * Transmutation unique : DISCIPLINE → STRUCTURE
 * Animation Canvas 2D + GSAP, déclenchée au scroll (une seule fois)
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  targetX: number;
  targetY: number;
}

const OLD_WORD = 'DISCIPLINE';
const NEW_WORD = 'STRUCTURE';
const EKKLO_BLUE = '#112aed';
const PARTICLE_COUNT = 80; // Optimisé : 80-120 range, on prend le minimum

// Détection mobile pour tuning
const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
};

export default function HeroGenesisCore({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textOldRef = useRef<HTMLDivElement>(null);
  const textNewRef = useRef<HTMLDivElement>(null);
  const nucleusRef = useRef<HTMLDivElement>(null);
  
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  
  const [phase, setPhase] = useState<'stable' | 'dissolving' | 'nucleus' | 'condensing' | 'final'>('stable');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  // Vérifier prefers-reduced-motion et détection mobile
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    setIsMobileDevice(isMobile());

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    const handleResize = () => {
      setIsMobileDevice(isMobile());
    };

    mediaQuery.addEventListener('change', handleChange);
    window.addEventListener('resize', handleResize);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Animation Canvas pour les particules (optimisée)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (particlesRef.current.length === 0) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      // Dessiner et mettre à jour les particules
      particlesRef.current = particlesRef.current.filter((particle) => {
        const dx = particle.targetX - particle.x;
        const dy = particle.targetY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const attraction = 0.15;
        const damping = 0.95;
        
        particle.vx += (dx / Math.max(distance, 1)) * attraction;
        particle.vy += (dy / Math.max(distance, 1)) * attraction;
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= damping;
        particle.vy *= damping;
        
        particle.life -= 0.015;

        const alpha = Math.max(0, Math.min(0.4, particle.life / particle.maxLife));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return particle.life > 0 && distance > 2;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [reducedMotion]);

  // Créer les particules depuis le texte
  const createParticlesFromText = (textElement: HTMLElement) => {
    if (!textElement || !canvasRef.current || !containerRef.current) return;

    const rect = textElement.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;

    const particles: Particle[] = [];
    // Réduire particules sur mobile
    const particleCount = isMobileDevice ? Math.floor(PARTICLE_COUNT * 0.6) : PARTICLE_COUNT;

    for (let i = 0; i < particleCount; i++) {
      const x = rect.left - containerRect.left + Math.random() * rect.width;
      const y = rect.top - containerRect.top + Math.random() * rect.height;
      
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1,
        maxLife: 1,
        size: 1 + Math.random(),
        targetX: centerX,
        targetY: centerY,
      });
    }

    particlesRef.current = particles;
  };

  // Timeline principale avec GSAP
  useEffect(() => {
    if (reducedMotion || !containerRef.current || !textOldRef.current || !textNewRef.current || !nucleusRef.current || hasTriggered) {
      // Mode réduit : GSAP comme seule source de vérité
      if (reducedMotion && textNewRef.current) {
        gsap.set(textNewRef.current, {
          textContent: NEW_WORD,
          color: '#FFFFFF',
          opacity: 1,
        });
        // Dispatcher immédiatement en mode réduit
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('genesis:completed'));
        }, 100);
        // Marquer comme complété pour éviter les doubles dispatchs
        (window as any).__genesisCompleted = true;
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Mobile tuning : coefficient de durée (0.8 = réduction de 20%)
    const durationMultiplier = isMobileDevice ? 0.8 : 1;

    // Garantir que DISCIPLINE apparaît AVANT l'animation
    // GSAP est la SEULE source de vérité pour le texte
    gsap.set(textOldRef.current, {
      textContent: OLD_WORD,
      opacity: 1,
      color: '#6B7280',
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
    });

    setPhase('stable');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
        immediateRender: false,
        onEnter: () => {
          setHasTriggered(true);
        },
        // Forcer le refresh pour détecter si déjà visible
        onRefresh: () => {
          const st = tl.scrollTrigger;
          if (st && st.progress > 0 && !hasTriggered) {
            // Si déjà passé le point de déclenchement, jouer immédiatement
            setHasTriggered(true);
            tl.play();
          }
        },
      },
    });

    // Récupérer le ScrollTrigger et vérifier immédiatement
    const st = tl.scrollTrigger;
    if (st) {
      scrollTriggerRef.current = st;
      // Refresh pour calculer la position actuelle
      ScrollTrigger.refresh();
      // Si déjà visible, déclencher immédiatement
      if (st.progress > 0 && !hasTriggered) {
        setHasTriggered(true);
        tl.play();
      }
    } else {
      // Fallback : récupérer après un court délai
      setTimeout(() => {
        const st2 = tl.scrollTrigger;
        if (st2) {
          scrollTriggerRef.current = st2;
          ScrollTrigger.refresh();
          if (st2.progress > 0 && !hasTriggered) {
            setHasTriggered(true);
            tl.play();
          }
        }
      }, 50);
    }

    // Phase 1: Apparition de DISCIPLINE (léger blur → net)
    tl.fromTo(textOldRef.current,
      {
        opacity: 0,
        y: 20,
        filter: 'blur(8px)',
        color: '#6B7280',
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        color: '#6B7280',
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
      }
    );

    // Maintenir DISCIPLINE visible
    tl.to({}, { duration: 0.6 });

    // Phase 2: Dissolution
    tl.call(() => setPhase('dissolving'));
    tl.call(() => {
      if (textOldRef.current) {
        createParticlesFromText(textOldRef.current);
      }
    });
    tl.fromTo(textOldRef.current,
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
      },
      {
        opacity: 0,
        scale: 0.7,
        filter: 'blur(8px)',
        duration: 1.2 * durationMultiplier,
        ease: 'power2.in',
      }
    );
    tl.to({}, { duration: 0.4 * durationMultiplier });

    // Phase 3: Noyau central
    tl.call(() => setPhase('nucleus'));
    tl.set(textOldRef.current, { opacity: 0 });
    tl.fromTo(nucleusRef.current,
      {
        opacity: 0,
        scale: 0,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.6,
        ease: 'power2.out',
      }
    );
    // Pulsation organique (1-2 battements)
    tl.fromTo(nucleusRef.current,
      {
        scale: 1,
      },
      {
        scale: 1.15,
        duration: 0.8,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1, // 1-2 battements au total
      }
    );
    tl.to({}, { duration: 0.3 });

    // Phase 4: Condensation - STRUCTURE émerge
    tl.call(() => setPhase('condensing'));
    // GSAP est la SEULE source de vérité pour le texte
    tl.set(textNewRef.current, {
      textContent: NEW_WORD,
    });
    tl.fromTo(nucleusRef.current,
      {
        scale: 1.15,
        opacity: 1,
      },
      {
        scale: 0.8,
        opacity: 0.6,
        duration: 0.8 * durationMultiplier,
        ease: 'power2.inOut',
      }
    );
    tl.fromTo(textNewRef.current,
      {
        opacity: 0,
        scale: 0.3,
        y: 40,
        filter: 'blur(10px)',
        color: EKKLO_BLUE,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'blur(0px)',
        color: EKKLO_BLUE,
        duration: 1 * durationMultiplier,
        ease: 'power3.out',
      }, `-=${0.4 * durationMultiplier}`);

    // Phase 5: Stabilisation
    tl.call(() => setPhase('final'));
    tl.fromTo(textNewRef.current,
      {
        color: EKKLO_BLUE,
      },
      {
        color: '#FFFFFF',
        duration: 0.8 * durationMultiplier,
        ease: 'power2.out',
      }
    );
    tl.fromTo(nucleusRef.current,
      {
        opacity: 0.6,
        scale: 0.8,
      },
      {
        opacity: 0,
        scale: 0,
        duration: 0.6 * durationMultiplier,
        ease: 'power2.in',
      }, `-=${0.4 * durationMultiplier}`);

    // Dispatcher l'événement à la fin de l'animation (une seule fois par session)
    tl.call(() => {
      if (!(window as any).__genesisCompleted) {
        window.dispatchEvent(new CustomEvent('genesis:completed'));
        (window as any).__genesisCompleted = true;
      }
    });

    timelineRef.current = tl;

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
      }
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, [reducedMotion, hasTriggered]);

  return (
    <div
      ref={containerRef}
      className={`relative text-center ${className}`}
      style={{ minHeight: '6rem' }}
    >
      {/* Canvas pour les particules */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Texte ancien : DISCIPLINE - GSAP contrôle tout */}
      <div
        ref={textOldRef}
        className="font-display text-4xl leading-tight md:text-8xl uppercase tracking-tight absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        aria-hidden={phase !== 'stable'}
      />

      {/* Texte nouveau : STRUCTURE - GSAP contrôle tout */}
      <div
        ref={textNewRef}
        className="font-display text-4xl leading-tight md:text-8xl uppercase tracking-tight absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        aria-live="polite"
      />

      {/* Noyau central (point dense, bleu EKKLO) */}
      {!reducedMotion && (
        <div
          ref={nucleusRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full opacity-0 pointer-events-none z-20"
          style={{
            backgroundColor: EKKLO_BLUE,
            boxShadow: `0 0 12px ${EKKLO_BLUE}40, 0 0 24px ${EKKLO_BLUE}20, inset 0 0 8px ${EKKLO_BLUE}60`,
          }}
        />
      )}
    </div>
  );
}

