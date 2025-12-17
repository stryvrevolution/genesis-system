'use client';

import { useState, useRef, useMemo } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type DiagnosticCard = {
  id: string;
  level: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  price: string;
  priceNote: string;
  isElite?: boolean;
};

const diagnosticCards: DiagnosticCard[] = [
  {
    id: 'ipt',
    level: 'Niveau 1 · Diagnostic',
    title: 'Rapport I.P.T.',
    subtitle: 'La vérité sur votre stagnation.',
    description: 'Analyse forensique de 273 points de données, croisés avec 300+ études scientifiques, pour identifier les causes structurelles réelles qui freinent votre transformation. Vous recevez votre Indice de Potentiel de Transformation (IPT), la lecture précise de vos blocages dominants, et une feuille de route stratégique pour comprendre quoi corriger, quoi arrêter, et quoi prioriser.',
    bullets: [
      'Aucun protocole. Aucun suivi. Aucune promesse.',
      'De la clarté avant toute tentative de transformation.',
    ],
    price: '45€',
    priceNote: 'Le rapport complet (PDF).',
  },
  {
    id: 'protocol',
    level: 'Niveau 2 · Activation',
    title: 'Protocol G+',
    subtitle: 'Action directe sur les freins identifiés.',
    description: 'Le Protocole G+ transforme votre Rapport IPT en architecture quotidienne vivante. Nutrition, entraînement et habitudes sont entièrement personnalisés à partir de vos freins réels, puis ajustés en continu selon votre réponse physiologique, via l\'écosystème EKKLO.',
    bullets: [
      'Ici, la donnée devient action.',
      'Vous ne forcez pas la transformation, vous augmentez votre capacité à transformer.',
    ],
    price: '260€',
    priceNote: '/ 6 semaines',
  },
  {
    id: 'elite',
    level: 'Niveau 3 · Ingénierie',
    title: 'GENESIS ELITE',
    subtitle: 'Transformation systémique complète · Coaching 3.0.',
    description: 'GENESIS ELITE est une approche de coaching 3.0, destinée à ceux qui exigent le plus haut niveau de personnalisation. Elle inclut le Rapport IPT, le Protocole G+, un accès coach direct, des ajustements en temps réel, et une analyse génétique avancée, pour piloter votre transformation de manière systémique : physique, métabolique, hormonale et mentale.',
    bullets: [
      'Ce n\'est plus un programme.',
      'C\'est de l\'ingénierie humaine personnalisée.',
    ],
    price: '430€',
    priceNote: '/ 6 semaines',
    isElite: true,
  },
];

type DiagnosticCardProps = {
  card: DiagnosticCard;
  index: number;
};

function DiagnosticCard({ card, index }: DiagnosticCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Générer des trajectoires de particules avec rebond (mémorisées pour stabilité)
  const particlePaths = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const seed = i * 137.508; // Utiliser un angle d'or pour une distribution uniforme
      const startX = 15 + (Math.sin(seed) * 0.35 + 0.5) * 70; // Entre 15% et 85%
      const startY = 15 + (Math.cos(seed * 1.3) * 0.35 + 0.5) * 70;
      
      // Vitesse et direction initiales variées
      const angle = seed * 2;
      const speed = 15 + (i % 4) * 5; // Vitesses variées
      let vx = Math.cos(angle) * speed;
      let vy = Math.sin(angle) * speed;
      
      // Simuler le rebond sur les bords avec amortissement
      const bouncePoints = [{ x: startX, y: startY }];
      let currentX = startX;
      let currentY = startY;
      let currentVx = vx;
      let currentVy = vy;
      
      // Générer 4 points de rebond pour créer une trajectoire
      for (let step = 0; step < 4; step++) {
        // Avancer selon la vitesse
        currentX += currentVx * 0.3;
        currentY += currentVy * 0.3;
        
        // Rebond sur les bords horizontaux (avec marge de 10%)
        if (currentX <= 10) {
          currentVx = Math.abs(currentVx) * 0.75; // Rebond vers la droite
          currentX = 10;
        } else if (currentX >= 90) {
          currentVx = -Math.abs(currentVx) * 0.75; // Rebond vers la gauche
          currentX = 90;
        }
        
        // Rebond sur les bords verticaux
        if (currentY <= 10) {
          currentVy = Math.abs(currentVy) * 0.75; // Rebond vers le bas
          currentY = 10;
        } else if (currentY >= 90) {
          currentVy = -Math.abs(currentVy) * 0.75; // Rebond vers le haut
          currentY = 90;
        }
        
        // Ajouter une petite variation pour plus de naturel (basée sur seed pour stabilité)
        const variation = Math.sin(seed * (step + 1)) * 2;
        currentVx += variation;
        currentVy += Math.cos(seed * (step + 1.5)) * 2;
        
        bouncePoints.push({ x: currentX, y: currentY });
      }
      
      return { startX, startY, bouncePoints };
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPos = e.clientX - rect.left;
    const yPos = e.clientY - rect.top;
    
    setMousePosition({ x: xPos, y: yPos });
    mouseX.set(xPos);
    mouseY.set(yPos);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative group h-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {/* Liquid Glass Card Container */}
      <div className="relative h-full overflow-hidden" style={{ borderRadius: '1.5rem' }}>
        {/* Ambient Light - Glow géant en background avec pulse */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(var(--accent-rgb), 0.1) 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
          animate={{
            opacity: isHovered ? [0.1, 0.15, 0.1] : 0,
            scale: isHovered ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Corner Glows (GENESIS ELITE uniquement) */}
        {card.isElite && (
          <>
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle, rgba(var(--accent-rgb), 0.3) 0%, transparent 70%)`,
                filter: 'blur(40px)',
                transform: 'translate(50%, -50%)',
              }}
              animate={{
                opacity: isHovered ? [0, 0.3, 0] : 0,
                scale: isHovered ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-32 h-32 opacity-0 group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle, rgba(var(--accent-rgb), 0.3) 0%, transparent 70%)`,
                filter: 'blur(40px)',
                transform: 'translate(-50%, 50%)',
              }}
              animate={{
                opacity: isHovered ? [0, 0.3, 0] : 0,
                scale: isHovered ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.5,
              }}
            />
          </>
        )}

        {/* Border Shimmer - Ligne lumineuse animée au survol */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              borderRadius: '1.5rem',
              boxShadow: `0 0 20px rgba(var(--accent-rgb), 0.3)`,
            }}
            animate={{
              boxShadow: [
                `0 0 20px rgba(var(--accent-rgb), 0.3)`,
                `0 0 40px rgba(var(--accent-rgb), 0.5)`,
                `0 0 20px rgba(var(--accent-rgb), 0.3)`,
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* Liquid Glass Base */}
        <div
          className="relative h-full p-12 border border-white/5 flex flex-col z-0"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: '1.5rem',
          }}
        >
          {/* Mouse Spotlight */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: '300px',
              height: '300px',
              background: card.isElite
                ? `radial-gradient(circle, rgba(var(--accent-rgb), 0.15) 0%, transparent 70%)`
                : `radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)`,
              filter: 'blur(40px)',
              x: x,
              y: y,
              left: -150,
              top: -150,
            }}
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Floating Particles - Essaim animé avec rebond pour toutes les cartes */}
          {isHovered && (
            <>
              {particlePaths.map((path, i) => {
                const size = 2 + (i % 3) * 1.5; // Tailles variées mais cohérentes
                const duration = 6 + (i % 3) * 1.5; // Durées variées
                
                // Utiliser tous les points de rebond pour une trajectoire complète
                const allPoints = path.bouncePoints;
                const keyframeCount = allPoints.length;
                
                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      background: card.isElite ? 'var(--accent)' : 'rgba(var(--accent-rgb), 0.5)',
                      left: `${allPoints[0].x}%`,
                      top: `${allPoints[0].y}%`,
                      boxShadow: `0 0 ${size * 1.5}px ${card.isElite ? 'rgba(var(--accent-rgb), 0.6)' : 'rgba(var(--accent-rgb), 0.3)'}`,
                    }}
                    animate={{
                      left: allPoints.map(p => `${p.x}%`),
                      top: allPoints.map(p => `${p.y}%`),
                      opacity: Array.from({ length: keyframeCount }, (_, idx) => 
                        0.4 + 0.3 * Math.sin((idx / keyframeCount) * Math.PI * 2)
                      ),
                      scale: Array.from({ length: keyframeCount }, (_, idx) => 
                        0.9 + 0.2 * Math.sin((idx / keyframeCount) * Math.PI * 2)
                      ),
                    }}
                    transition={{
                      duration: duration,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: 'easeInOut',
                      times: Array.from({ length: keyframeCount }, (_, idx) => idx / (keyframeCount - 1)),
                    }}
                  />
                );
              })}
            </>
          )}

          {/* Content */}
          <div className="relative z-10 mb-8">
            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest block">
              {card.level}
            </span>
            <h3 className="font-display text-2xl text-white uppercase mt-4 mb-2">
              {card.title}
            </h3>
            <p className="font-sans text-sm text-gray-400 font-light mb-4 italic">
              {card.subtitle}
            </p>
            <p className="font-sans text-sm text-gray-400 font-light mb-6 leading-relaxed">
              {card.description}
            </p>
            <div className="space-y-2 mb-8">
              {card.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full accent-bullet mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: 'var(--accent-strong)' }}
                  />
                  <p className="font-sans text-sm text-gray-400 font-light">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Price Section */}
          <div className="mt-auto relative z-10">
            <div className="text-white text-xl font-light mb-2">{card.price}</div>
            <p className="font-sans text-sm text-gray-400 font-light">
              {card.priceNote}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function DiagnosticOffersSection() {
  return (
    <section id="audit" className="py-40 px-6 md:px-24 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24">
          <h2 className="font-display text-4xl md:text-6xl uppercase text-white mb-8 md:mb-0">
            Protocoles
          </h2>
          <p className="font-mono text-xs text-gray-500 uppercase tracking-widest max-w-md">
            Architecture biologique optimisée. Résultats mesurables. Approche scientifique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diagnosticCards.map((card, index) => (
            <DiagnosticCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

