'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PricingTier } from '@/types';
import { PRICE_IDS } from '@/lib/stripe';

const pricingTiers: PricingTier[] = [
  {
    id: 'tier1',
    name: 'Rapport IPT',
    price: 47,
    currency: 'EUR',
    stripe_price_id: PRICE_IDS.tier1,
    features: [
      'Rapport PDF 5-8 pages',
      'Score IPT breakdown',
      'Top 3-5 freins identifiés',
      'Recommandations générales',
    ],
    cta: 'Obtenir le rapport',
  },
  {
    id: 'tier2',
    name: 'Diagnostic Complet',
    price: 197,
    currency: 'EUR',
    stripe_price_id: PRICE_IDS.tier2,
    features: [
      'Bilan Complet (75Q)',
      'Analyse GENESIS ULTIMATE V3',
      'Rapport 12+ pages',
      'Protocole Phase 1 personnalisé',
    ],
    recommended: true,
    cta: 'Commencer le diagnostic',
  },
  {
    id: 'tier3',
    name: 'GENESIS ELITE',
    price: 1997,
    currency: 'EUR',
    stripe_price_id: PRICE_IDS.tier3,
    features: [
      'Tout le Diagnostic Complet',
      'Suivi 12 semaines',
      'Ajustements mensuels',
      'Accès coach direct',
    ],
    cta: 'Réserver mon coaching',
  },
];

type PricingCardProps = {
  tier: PricingTier;
  index: number;
  onCheckout: (tier: PricingTier) => void;
};

function PricingCard({ tier, index, onCheckout }: PricingCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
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
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Liquid Glass Card Container */}
      <div className="relative h-full overflow-hidden rounded-2xl">
        {/* Animated gradient background (liquid glass base) */}
        <motion.div
          className="absolute inset-0 opacity-50"
          style={{
            background: tier.recommended
              ? 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.15) 0%, rgba(var(--accent-rgb), 0.05) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
          }}
          animate={{
            backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : '0% 0%',
          }}
          transition={{
            duration: 3,
            repeat: isHovered ? Infinity : 0,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />

        {/* Spotlight effect (follows mouse) */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--accent-rgb), 0.15), transparent 40%)`,
            }}
          />
        )}

        {/* Glass morphism border */}
        <div
          className={`absolute inset-0 rounded-2xl border backdrop-blur-xl ${
            tier.recommended
              ? 'border-[var(--accent)]/30'
              : 'border-white/10'
          }`}
        />

        {/* Animated border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: tier.recommended
              ? 'linear-gradient(90deg, transparent, var(--accent), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            WebkitMaskImage: 'linear-gradient(transparent, white, transparent)',
            maskImage: 'linear-gradient(transparent, white, transparent)',
          }}
          animate={{
            x: isHovered ? ['-200%', '200%'] : '-200%',
          }}
          transition={{
            duration: 2,
            repeat: isHovered ? Infinity : 0,
            ease: 'linear',
          }}
        />

        {/* Floating particles */}
        {tier.recommended && isHovered && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: 'var(--accent)',
                  left: `${20 + i * 15}%`,
                  top: '50%',
                }}
                animate={{
                  y: [0, -100, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            ))}
          </>
        )}

        {/* Card content */}
        <div className="relative z-10 p-8">
          {/* Badge pour recommended */}
          {tier.recommended && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3 + index * 0.15,
                type: 'spring',
                bounce: 0.5,
              }}
              className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(var(--accent-rgb), 0.15)',
                color: 'var(--accent)',
                border: '1px solid rgba(var(--accent-rgb), 0.3)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: 'var(--accent)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: 'var(--accent)' }}
                />
              </span>
              RECOMMANDÉ
            </motion.div>
          )}

          {/* Titre */}
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + index * 0.15 }}
            className="text-2xl font-bold mb-2"
            style={{
              color: tier.recommended ? 'var(--accent)' : 'white',
            }}
          >
            {tier.name}
          </motion.h3>

          {/* Prix */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.3 + index * 0.15,
              type: 'spring',
            }}
            className="mb-4"
          >
            <span className="text-5xl font-bold text-white">
              {tier.price.toLocaleString('fr-FR')}
            </span>
            <span className="text-white/60 ml-2">€</span>
          </motion.div>

          {/* Features */}
          <ul className="space-y-3 mb-8">
            {tier.features.map((feature, featureIndex) => (
              <motion.li
                key={featureIndex}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5 + index * 0.15 + featureIndex * 0.05,
                }}
                className="flex items-start gap-3 text-sm"
              >
                <motion.svg
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{
                    color: tier.recommended
                      ? 'var(--accent)'
                      : 'rgba(255,255,255,0.7)',
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
                <span className="text-white/80">{feature}</span>
              </motion.li>
            ))}
          </ul>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCheckout(tier)}
            className="w-full py-3 px-6 rounded-xl font-medium transition-all duration-300 relative overflow-hidden group/btn"
            style={{
              background: tier.recommended
                ? 'var(--accent)'
                : 'rgba(255,255,255,0.1)',
              color: tier.recommended
                ? 'white'
                : 'rgba(255,255,255,0.9)',
              border: tier.recommended
                ? 'none'
                : '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {/* Button shimmer effect */}
            <motion.div
              className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              }}
            />
            <span className="relative z-10">{tier.cta}</span>
          </motion.button>
        </div>

        {/* Corner accent (only for recommended) */}
        {tier.recommended && (
          <motion.div
            initial={{ scale: 0, rotate: 45 }}
            whileInView={{ scale: 1, rotate: 45 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.5 + index * 0.15,
              type: 'spring',
            }}
            className="absolute top-0 right-0 w-20 h-20 -mr-10 -mt-10 opacity-30"
            style={{
              background:
                'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

// Section complète
export function PricingSection() {
  const handleCheckout = async (tier: PricingTier) => {
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tier: tier.id,
          priceId: tier.stripe_price_id,
        }),
      });

      const data = await response.json();
      if (data.success && data.data?.checkout_url) {
        window.location.href = data.data.checkout_url;
      } else {
        console.error('Checkout error:', data);
      }
    } catch (error) {
      console.error('Error creating checkout:', error);
    }
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black" />

      {/* Ambient light effects */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--accent)' }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              background:
                'linear-gradient(135deg, white 0%, rgba(255,255,255,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Choisissez votre formule
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            Des solutions adaptées à chaque besoin, de l'analyse rapide au
            coaching complet
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              index={index}
              onCheckout={handleCheckout}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

