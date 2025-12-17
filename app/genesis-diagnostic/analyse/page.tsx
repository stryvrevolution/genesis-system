"use client"

import { motion } from 'framer-motion'
import { ChevronLeft, ShieldCheck, Activity } from 'lucide-react'
import Link from 'next/link'
import IPTCalculator from '@/components/calculator/IPTCalculator'
import { PrecisionCard } from '@/components/ui/PrecisionCard'

export default function AnalysePage() {
  return (
    <main className="min-h-screen bg-[#030308] text-white font-sans selection:bg-white/20 relative overflow-hidden flex flex-col">
      
      {/* Header Minimaliste "Mode Focus" */}
      <header className="relative z-20 h-16 border-b border-white/5 bg-[#030308]/80 backdrop-blur-md flex items-center justify-between px-6">
        <Link href="/genesis-diagnostic" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-mono uppercase tracking-widest">
           <ChevronLeft className="w-4 h-4" />
           Retour au QG
        </Link>
        <div className="flex items-center gap-2">
           <span className="w-1.5 h-1.5 bg-white/60 rounded-full"></span>
           <span className="text-[10px] font-mono tracking-[0.2em] text-[var(--accent)] uppercase opacity-80">Secure Connection</span>
        </div>
      </header>

      {/* Contenu Central */}
      <section className="relative z-10 flex-1 flex flex-col justify-center items-center p-6 md:p-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl space-y-8"
        >
          <div className="text-center space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                <Activity className="w-3 h-3 text-[var(--accent)]" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-gray-400">IPT Protocol v3.0</span>
             </div>
             <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white">
               Initialisation du Scan
             </h1>
             <p className="text-gray-400 text-sm max-w-lg mx-auto">
               Répondez avec honnêteté. L'algorithme a besoin de données précises pour générer votre carte métabolique.
             </p>
          </div>

          {/* Le Calculateur Encapsulé */}
          <PrecisionCard className="p-1 bg-[#050511]/90 border-white/10" label="INPUT TERMINAL">
             <IPTCalculator />
          </PrecisionCard>

          <div className="flex justify-center items-center gap-2 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
            <ShieldCheck className="w-3 h-3" />
            <span>Données cryptées & confidentielles</span>
          </div>
        </motion.div>
      </section>
    </main>
  )
}