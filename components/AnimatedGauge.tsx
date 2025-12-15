'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface GaugeProps {
  score: number;
  label: string;
}

export const AnimatedGauge = ({ score, label }: GaugeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Calcul précis de la circonférence pour r=70 (2 * PI * r)
    const radius = 70;
    const circumference = 2 * Math.PI * radius; // environ 439.82

    // Objet proxy pour animer la valeur numérique de 0 à score
    let proxy = { value: 0 };
    
    // Animation GSAP
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        value: score,
        duration: 2.5, // Durée fixe pour synchronisation parfaite
        ease: "power2.out", // Ralentissement naturel à la fin
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // L'anim commence quand le haut de la jauge est à 80% de l'écran
        },
        onUpdate: () => {
          // 1. Mise à jour du Chiffre (Compteur)
          if (textRef.current) {
            textRef.current.textContent = Math.round(proxy.value).toString();
          }
          
          // 2. Mise à jour de la Jauge (Stroke Offset)
          // Offset = Circonférence - (Partie remplie)
          if (circleRef.current) {
            const offset = circumference - (circumference * proxy.value) / 100;
            circleRef.current.style.strokeDashoffset = offset.toString();
          }
        }
      });
    }, containerRef);

    return () => ctx.revert(); // Nettoyage
  }, [score]);

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center group">
      <div className="relative w-40 h-40 flex items-center justify-center mb-6">
        <svg className="w-full h-full transform -rotate-90">
          {/* CERCLE DE FOND (Gris très fin) */}
          <circle 
            cx="80" cy="80" r="70" 
            stroke="currentColor" strokeWidth="1" 
            fill="transparent" 
            className="text-white/5" 
          />
          
          {/* CERCLE DE PROGRESSION (Blanc/Bleu) */}
          <circle 
            ref={circleRef}
            cx="80" cy="80" r="70" 
            stroke="currentColor" strokeWidth="2" 
            fill="transparent" 
            // On définit la longueur totale du trait
            strokeDasharray={2 * Math.PI * 70} 
            // État initial : Complètement vide (Offset = Circonférence)
            strokeDashoffset={2 * Math.PI * 70}
            className="text-white transition-all ease-out opacity-90 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            style={{ strokeLinecap: 'square' }}
          />
        </svg>
        
        {/* TEXTE CENTRAL (Compteur) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span ref={textRef} className="text-4xl font-display font-light text-white tracking-tighter">
            0
          </span>
        </div>
      </div>
      
      {/* Séparateur décoratif */}
      <div className="h-[1px] w-12 bg-white/20 mb-4 transition-all duration-1000 group-hover:w-24 group-hover:bg-blue-500/50"></div>
      
      {/* Label */}
      <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gray-400">{label}</h4>
    </div>
  );
};
