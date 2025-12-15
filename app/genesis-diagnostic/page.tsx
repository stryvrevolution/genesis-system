'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FingerprintButton } from '@/components/FingerprintButton';
import { AnimatedGauge } from '@/components/AnimatedGauge';

export default function GenesisLuxury() {
  const heroRef = useRef(null);

  // Animations d'apparition au scroll (GSAP)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero : Apparition lente
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 2, ease: "power2.out" }
    );

    // Sections : Reveal doux
    gsap.utils.toArray('.reveal-on-scroll').forEach((elem: any) => {
      gsap.fromTo(elem,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.5, ease: "power2.out",
          scrollTrigger: { trigger: elem, start: "top 90%" }
        }
      );
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#080808] text-gray-300 font-sans selection:bg-white/20 selection:text-white overflow-x-hidden">
      
      {/* --- BACKGROUND : TEXTURE & NUANCES --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grain très fin (Noise) */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay"></div>
        {/* Halo Bleu Nuit (Deep Blue Glow) */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-[#0f172a] rounded-full blur-[150px] opacity-40"></div>
      </div>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full px-8 md:px-16 py-8 flex justify-between items-center z-50 mix-blend-difference">
        <div className="font-display font-bold text-lg tracking-[0.2em] uppercase text-white">
          GENESIS<span className="font-light opacity-50">.SYS</span>
        </div>
        <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.25em] font-medium text-gray-400">
          <a href="#vision" className="hover:text-white transition-colors duration-500">Vision</a>
          <a href="#science" className="hover:text-white transition-colors duration-500">Science</a>
          <a href="#audit" className="hover:text-white transition-colors duration-500">Audit</a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 z-10">
        
        <div ref={heroRef} className="text-center max-w-5xl flex flex-col items-center">
          <p className="font-mono text-[10px] text-blue-200/60 uppercase tracking-[0.3em] mb-8">
            Coaching 3.0 — Architecture Biologique
          </p>
          

          <div className="h-[1px] w-24 bg-white/20 mx-auto mb-12"></div>

          <p className="font-sans text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-16">
            Nous ne sommes pas des coachs. Nous sommes des ingénieurs du corps.
            Optimisez votre infrastructure biologique avec une précision clinique.
          </p>
          
          {/* CTA : LE BOUTON EMPREINTE (Composant séparé) */}
          <div className="mt-4">
            <FingerprintButton />
          </div>
        </div>

        {/* Scroll Indicator Minimaliste */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 animate-pulse">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </section>

      {/* --- SECTION : LE CONSTAT --- */}
      <section id="vision" className="py-40 px-6 md:px-24 border-t border-white/5 bg-[#0A0A0A] relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="reveal-on-scroll">
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none mb-8">
              L'échec est <br/>
              <span className="text-gray-600">Structurel.</span>
            </h2>
          </div>
          <div className="reveal-on-scroll space-y-8 border-l border-white/10 pl-12">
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
      <section id="science" className="py-40 px-6 md:px-24 bg-[#080808] relative">
        {/* Glow Bleu Nuit très subtil */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="text-center mb-24 reveal-on-scroll">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blue-200/50 border border-blue-900/30 px-4 py-2 rounded-full">
            Méthodologie Forensique
          </span>
          <h2 className="font-display text-4xl md:text-5xl uppercase mt-8 text-white">Analyse 273 Points</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-5xl mx-auto">
          {/* Les Jauges Animées (Composants séparés) */}
          <div className="reveal-on-scroll"><AnimatedGauge score={88} label="Métabolique" /></div>
          <div className="reveal-on-scroll"><AnimatedGauge score={45} label="Psychologique" /></div>
          <div className="reveal-on-scroll"><AnimatedGauge score={72} label="Infrastructure" /></div>
        </div>

        <div className="mt-24 text-center reveal-on-scroll">
          <p className="font-mono text-xs text-gray-500 max-w-lg mx-auto">
            Données basées sur l'algorithme I.P.T. v3.1 validé sur n=150 transformations.
          </p>
        </div>
      </section>

      {/* --- SECTION : PROTOCOLES (OFFRES) --- */}
      <section id="audit" className="py-40 px-6 md:px-24 border-t border-white/5 bg-[#090909] relative overflow-hidden">
        
        {/* Effets de fond (Halos) */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-blue-900/5 rounded-full blur-[100px] animate-pulse duration-[10s]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 reveal-on-scroll">
            <h2 className="font-display text-4xl uppercase text-white">Protocoles</h2>
            <p className="font-mono text-gray-500 text-xs uppercase tracking-widest mt-4 md:mt-0">
              Solutions High-Frequency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-white/10 rounded-xl overflow-hidden bg-white/5">
            
            {/* OFFRE 1 : RAPPORT IPT */}
            <div className="p-12 bg-[#090909] hover:bg-[#0E0E0E] transition-all duration-500 group flex flex-col h-full reveal-on-scroll">
              <div className="flex-1">
                <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">01 / Audit</span>
                <h3 className="font-display text-2xl text-white uppercase mt-4 mb-4">Rapport I.P.T.</h3>
                <p className="font-sans text-sm text-gray-400 font-light mb-8 leading-relaxed">
                  <strong className="text-white">La vérité sur votre stagnation.</strong> Nous analysons 273 points de données croisés avec +300 études scientifiques pour isoler la "Root Cause" de vos blocages. Recevez votre mode d'emploi métabolique : la feuille de route exacte pour déverrouiller votre potentiel génétique.
                </p>
              </div>
              <div className="text-white text-xl font-light mt-auto">28€</div>
            </div>

            {/* OFFRE 2 : PROTOCOL G+ (FOCUS) */}
            <div className="p-12 bg-[#090909] hover:bg-[#0E0E0E] transition-all duration-500 relative group overflow-hidden flex flex-col h-full reveal-on-scroll">
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-blue-900/50 to-transparent opacity-50"></div>
              
              {/* Animation ADN (Fond subtil) */}
              <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity duration-700" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1E40AF" />
                  </linearGradient>
                </defs>
                <g style={{ animation: 'spin 20s linear infinite' }}>
                   {/* Particules simulées */}
                   <circle cx="20" cy="20" r="1" fill="url(#dnaGradient)" />
                   <circle cx="80" cy="80" r="1" fill="url(#dnaGradient)" />
                   <path d="M30 10 Q 50 50 70 90" stroke="url(#dnaGradient)" strokeWidth="0.2" fill="none" />
                   <path d="M70 10 Q 50 50 30 90" stroke="url(#dnaGradient)" strokeWidth="0.2" fill="none" />
                </g>
              </svg>
              
              <div className="flex-1 relative z-10">
                <span className="font-mono text-xs text-blue-400 uppercase tracking-widest">02 / Système</span>
                <h3 className="font-display text-2xl text-white uppercase mt-4 mb-4">Protocol G+.</h3>
                <p className="font-sans text-sm text-gray-400 font-light mb-8 leading-relaxed">
                  <strong className="text-white">IA Forensique & Écosystème App.</strong> Votre rapport I.P.T. converti en architecture quotidienne. Nutrition et entraînement pilotés par la donnée pour une adhérence sans faille. <br/><span className="text-blue-400">Résultats garantis.</span>
                </p>
              </div>
              <div className="font-sans text-white text-xl font-light mt-auto relative z-10">190€</div>
            </div>

            {/* OFFRE 3 : GENESIS ELITE */}
            <div className="p-12 bg-[#090909] hover:bg-[#0E0E0E] transition-all duration-500 group flex flex-col h-full reveal-on-scroll">
              <div className="flex-1">
                <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">03 / Élite</span>
                <h3 className="font-display text-2xl text-white uppercase mt-4 mb-4">Genesis Elite.</h3>
                <p className="font-sans text-sm text-gray-400 font-light mb-8 leading-relaxed">
                  <strong className="text-white">Biohacking & Ingénierie 1-on-1.</strong> Optimisation maximale. Analyse de biomarqueurs sanguins et pilotage en temps réel par nos coachs fondateurs. Pour ceux qui refusent la stagnation et exigent l'élite de la transformation physique.
                </p>
              </div>
              <div className="text-white text-xl font-light mt-auto">320€</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-32 px-6 md:px-24 bg-[#050505] text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-5xl md:text-7xl uppercase text-white mb-12 tracking-tight">
            Prêt pour la <br/>réalité ?
          </h2>
          
          <div className="flex justify-center">
             <button className="font-display px-12 py-6 border border-white/20 text-white uppercase text-sm tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-500">
               Lancer le Scan I.P.T.
             </button>
          </div>

          <div className="font-mono mt-24 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest">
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
  );
}