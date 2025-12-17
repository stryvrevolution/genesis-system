'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { AnimatedGauge } from '@/components/AnimatedGauge';
import { DiagnosticOffersSection } from '@/components/DiagnosticCards';

const GenesisWebGL = dynamic(
  () => import('@/components/webgl/GenesisWebGL'),
  { ssr: false }
);

export default function GenesisLuxury() {
  const heroRef = useRef(null);

  return (
    <>
      <GenesisWebGL />
      <main className="min-h-screen text-gray-300 font-sans selection:bg-white/20 selection:text-white overflow-x-hidden" style={{ position: 'relative', zIndex: 1 }}>
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 z-10">
        <div ref={heroRef} className="text-center max-w-5xl flex flex-col items-center">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8"
            style={{ color: 'var(--accent)', opacity: 0.6 }}
          >
            Laboratoire de Transformation 3.0.
          </p>
          
          <div className="h-[1px] w-24 bg-white/20 mx-auto mb-12"></div>

          <p className="font-sans text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-16">
            Nous ne sommes pas des coachs. Nous sommes des ingénieurs du corps.
            Optimisez votre infrastructure biologique avec une précision clinique.
            Adhérence + Résultat = Réussite.
          </p>
        </div>
      </section>

      {/* --- SECTION : LE CONSTAT --- */}
      <section id="vision" className="py-40 px-6 md:px-24 border-t border-white/5 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none mb-8">
              L'échec est <br/>
              <span className="text-gray-600">Structurel.</span>
            </h2>
          </div>
          <div className="space-y-8 border-l border-white/10 pl-12">
            <p className="font-sans text-xl text-gray-300 font-light leading-relaxed">
              85% des programmes échouent. Non par manque de volonté, mais par manque de données.
            </p>
            <p className="font-mono text-xs text-gray-500 leading-relaxed uppercase tracking-wide">
              Résistance à l'insuline — Cortisol Chronique — Dysfonction HPA.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION : ANALYSE (JAUGES) --- */}
      <section id="science" className="py-40 px-6 md:px-24 relative">
        <div className="text-center mb-24">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em] px-4 py-2 rounded-full border"
            style={{
              color: 'var(--accent)',
              borderColor: 'rgba(174, 183, 194, 0.28)',
              opacity: 0.5,
            }}
          >
            Méthodologie Forensique
          </span>
          <h2 className="font-display text-4xl md:text-5xl uppercase mt-8 text-white">Analyse 273 Points</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-5xl mx-auto">
          <div><AnimatedGauge score={88} label="Métabolique" /></div>
          <div><AnimatedGauge score={45} label="Psychologique" /></div>
          <div><AnimatedGauge score={72} label="Infrastructure" /></div>
        </div>

        <div className="mt-24 text-center">
          <p className="font-mono text-xs text-gray-500 max-w-lg mx-auto">
            Données basées sur l'algorithme I.P.T. v3.1 validé sur n=150 transformations.
          </p>
        </div>
      </section>

      {/* --- SECTION : PROTOCOLES (OFFRES) --- */}
      <DiagnosticOffersSection />

      {/* PHASE 4 - Footer de consécration */}
      <footer className="py-32 px-6 md:px-24 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16" style={{ paddingBottom: '140px' }}>
            <p className="font-sans text-sm text-gray-400 font-light leading-relaxed">
              Indice de Potentiel de Transformation activé.
            </p>
            <p className="font-sans text-sm text-gray-400 font-light leading-relaxed mt-2">
              Votre architecture est prête à être analysée.
            </p>
          </div>

          <div className="font-mono flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest">
            <p>Genesis System © 2025</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span>Scientific Board</span>
              <span>Legal</span>
              <span>Stryv Lab</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
    </>
  );
}
