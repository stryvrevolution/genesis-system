export default function GenesisLandingPage() {
    return (
      <div className="min-h-screen bg-[#021a18] text-white">
        {/* Hero - Laboratoire Immersif */}
        <section className="relative px-6 py-32 overflow-hidden">
          {/* Radial gradient glow effect */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-[#0d302c]/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#2dd4bf]/5 rounded-full blur-3xl"></div>
          </div>
  
          {/* Content */}
          <div className="relative z-10 max-w-6xl mx-auto space-y-12">
            {/* Badge Lab */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#0d302c]/40 border border-[#2dd4bf]/20 rounded-full backdrop-blur-sm">
              <span className="font-mono text-sm text-[#2dd4bf]">🔬 GENESIS Lab</span>
              <span className="text-gray-600">|</span>
              <span className="text-sm text-gray-400">Laboratoire de Transformation 3.0</span>
            </div>
  
            {/* Titre massif */}
            <div className="space-y-6">
              <h1 className="text-7xl md:text-8xl font-bold tracking-tight leading-[0.9]">
                <span className="text-white">Transforme ton</span><br />
                <span className="text-white">physique avec</span><br />
                <span className="text-[#2dd4bf]">précision clinique</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-[#cbd5e1] max-w-3xl leading-relaxed">
                Perte de gras, gain musculaire ou performance: l'Index Potentiel Transformation 
                identifie TES freins métaboliques, psychologiques et environnementaux 
                <span className="text-white font-medium"> avant même de commencer.</span>
              </p>
            </div>
  
            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#calculator" 
                className="group px-8 py-4 bg-[#2dd4bf] text-[#021a18] font-semibold rounded-full hover:bg-[#0ed7b5] transition-all duration-200 hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  Diagnostic gratuit
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </a>
              <a 
                href="#science" 
                className="px-8 py-4 bg-transparent border border-gray-500 text-white font-semibold rounded-full hover:border-[#2dd4bf] hover:bg-[#0d302c]/40 transition-all duration-200"
              >
                Méthodologie
              </a>
            </div>
  
            {/* Data box - Style Monospace */}
            <div className="pt-8">
              <div className="bg-[#0d302c]/40 border border-[#2dd4bf]/20 rounded-xl p-8 backdrop-blur-sm hover:border-[#2dd4bf]/40 transition-colors duration-300">
                <div className="font-mono text-sm space-y-2">
                  <div className="text-gray-500">// Validation empirique (n=150 transformations)</div>
                  <div className="text-[#cbd5e1]">
                    <span className="text-[#2dd4bf]">top_predictors</span>: &#123;
                  </div>
                  <div className="text-[#cbd5e1] pl-6">
                    psychology: <span className="text-[#2dd4bf] font-bold">r² = 0.57</span>,
                  </div>
                  <div className="text-[#cbd5e1] pl-6">
                    environment: <span className="text-[#2dd4bf] font-bold">r² = 0.42</span>,
                  </div>
                  <div className="text-[#cbd5e1] pl-6">
                    metabolic: <span className="text-gray-400 font-bold">r² = 0.38</span>
                  </div>
                  <div className="text-[#cbd5e1]">&#125;</div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Social proof bar */}
        <section className="px-6 py-16 border-y border-[#0d302c]">
          <div className="max-w-6xl mx-auto">
            <p className="text-center font-mono text-xs text-gray-500 tracking-widest uppercase mb-3">
              Trusted by 150+ transformations
            </p>
            <p className="text-center text-xs text-gray-600">
              -12kg à +8kg masse maigre • Root Cause approach • 300+ peer-reviewed studies
            </p>
          </div>
        </section>
  
        {/* Problem - Bento Grid */}
        <section id="science" className="px-6 py-32 max-w-6xl mx-auto">
          <div className="space-y-8 mb-20">
            <h2 className="text-6xl md:text-7xl font-bold tracking-tight leading-[0.95]">
              <span className="text-white">90% des</span><br />
              <span className="text-white">transformations</span><br />
              <span className="text-gray-600">échouent</span>
            </h2>
            <p className="text-2xl text-[#cbd5e1] max-w-3xl leading-relaxed">
              Les freins cachés sabotent la progression. 
              <span className="text-[#2dd4bf]"> Peu importe l'objectif.</span>
            </p>
          </div>
  
          {/* Bento Grid - 4 freins */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Frein 1 - Métabolique */}
            <div className="group p-10 bg-[#0d302c]/30 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
              <div className="inline-block px-3 py-1.5 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 text-[#2dd4bf] font-mono text-xs font-semibold rounded-md mb-6">
                MÉTABOLIQUE
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Freins biochimiques</h3>
              <p className="text-[#cbd5e1] leading-relaxed">
                Résistance insuline (88% obèses), cortisol chronique, thyroïde subclinique. 
                <span className="text-white font-semibold"> Jamais testés. Jamais corrigés.</span>
              </p>
              <div className="mt-6 pt-6 border-t border-[#0d302c]">
                <div className="flex items-center gap-3 text-sm font-mono text-gray-500">
                  <span className="text-[#2dd4bf]">●</span>
                  <span>IR detection rate: 88%</span>
                </div>
              </div>
            </div>
  
            {/* Frein 2 - Psychologique */}
            <div className="group p-10 bg-[#0d302c]/30 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
              <div className="inline-block px-3 py-1.5 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 text-[#2dd4bf] font-mono text-xs font-semibold rounded-md mb-6">
                PSYCHOLOGIQUE
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Freins mentaux</h3>
              <p className="text-[#cbd5e1] leading-relaxed">
                Self-efficacy, locus of control, emotional eating. 
                <span className="text-white font-semibold"> Le prédicteur #1 ignoré par 95%.</span>
              </p>
              <div className="mt-6 pt-6 border-t border-[#0d302c]">
                <div className="flex items-center gap-3 text-sm font-mono text-gray-500">
                  <span className="text-[#2dd4bf]">●</span>
                  <span>Predictive power: r² = 0.57</span>
                </div>
              </div>
            </div>
  
            {/* Frein 3 - Environnemental */}
            <div className="group p-10 bg-[#0d302c]/30 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
              <div className="inline-block px-3 py-1.5 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 text-[#2dd4bf] font-mono text-xs font-semibold rounded-md mb-6">
                ENVIRONNEMENTAL
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Freins contextuels</h3>
              <p className="text-[#cbd5e1] leading-relaxed">
                Sabotage familial, pression sociale, contraintes professionnelles. 
                <span className="text-white font-semibold"> L'environnement dicte 42% du succès.</span>
              </p>
              <div className="mt-6 pt-6 border-t border-[#0d302c]">
                <div className="flex items-center gap-3 text-sm font-mono text-gray-500">
                  <span className="text-[#2dd4bf]">●</span>
                  <span>Success correlation: r² = 0.42</span>
                </div>
              </div>
            </div>
  
            {/* Frein 4 - Infrastructure */}
            <div className="group p-10 bg-[#0d302c]/30 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
              <div className="inline-block px-3 py-1.5 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 text-[#2dd4bf] font-mono text-xs font-semibold rounded-md mb-6">
                INFRASTRUCTURE
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Freins logistiques</h3>
              <p className="text-[#cbd5e1] leading-relaxed">
                Budget, temps disponible, accès équipement, capacité meal prep. 
                <span className="text-white font-semibold"> Contraintes ignorées = programme inapplicable.</span>
              </p>
              <div className="mt-6 pt-6 border-t border-[#0d302c]">
                <div className="flex items-center gap-3 text-sm font-mono text-gray-500">
                  <span className="text-[#2dd4bf]">●</span>
                  <span>Adherence factor: Critical</span>
                </div>
              </div>
            </div>
          </div>
  
          {/* Insight box */}
          <div className="mt-12 p-10 bg-[#0d302c]/40 border-l-4 border-[#2dd4bf] rounded-r-2xl">
            <p className="text-xl text-[#cbd5e1] leading-relaxed">
              <span className="text-[#2dd4bf] font-bold font-mono">DISCOVERY → </span>
              Psychologie et environnement prédisent mieux le succès que le métabolisme. 
              <span className="text-white font-semibold"> Pourtant, 95% des programmes les ignorent complètement.</span>
            </p>
          </div>
        </section>
  
        {/* IPT Methodology */}
        <section className="px-6 py-32 bg-[#0d302c]/20">
          <div className="max-w-6xl mx-auto space-y-20">
            <div>
              <div className="inline-block px-4 py-2 bg-[#2dd4bf] text-[#021a18] font-mono text-xs font-bold rounded-full mb-8">
                MÉTHODOLOGIE GENESIS
              </div>
              <h2 className="text-6xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-8">
                <span className="text-white">L'Index Potentiel</span><br />
                <span className="text-white">Transformation</span>
              </h2>
              <p className="text-2xl text-[#cbd5e1] max-w-4xl leading-relaxed">
                Score prédictif 0-100 basé sur analyse forensique de 
                <span className="text-[#2dd4bf] font-mono"> 273 data points</span>. 
                Identifie TES freins spécifiques 
                <span className="text-white font-semibold"> avant même de commencer.</span>
              </p>
            </div>
  
            {/* Stats Grid - Monospace */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-10 bg-[#0d302c]/40 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
                <div className="font-mono text-6xl font-bold text-[#2dd4bf] mb-4">273</div>
                <div className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">Data Points</div>
                <div className="text-sm text-gray-500 leading-relaxed">
                  Métabolisme, psychologie, environnement, infrastructure
                </div>
              </div>
  
              <div className="p-10 bg-[#0d302c]/40 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
                <div className="font-mono text-6xl font-bold text-[#2dd4bf] mb-4">300+</div>
                <div className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">Études</div>
                <div className="text-sm text-gray-500 leading-relaxed">
                  Peer-reviewed. PubMed validé. Chaque variable scientifiquement prouvée.
                </div>
              </div>
  
              <div className="p-10 bg-[#0d302c]/40 border border-[#0d302c] rounded-2xl hover:border-[#2dd4bf]/40 transition-all duration-300">
                <div className="font-mono text-6xl font-bold text-[#2dd4bf] mb-4">n=150</div>
                <div className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">Validation</div>
                <div className="text-sm text-gray-500 leading-relaxed">
                  Empirique. Clients réels. Fat loss, muscle gain, performance.
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Calculator CTA */}
        <section id="calculator" className="px-6 py-32 max-w-5xl mx-auto text-center">
          <h2 className="text-6xl md:text-7xl font-bold tracking-tight mb-6">
            Calcule ton IPT
          </h2>
          <p className="text-xl text-[#cbd5e1] mb-4">
            48 questions. 10 minutes. Résultat instant.
          </p>
          <p className="font-mono text-sm text-gray-500 mb-16">
            100% gratuit. Zero bullshit.
          </p>
  
          <div className="p-16 bg-[#0d302c]/40 border border-[#0d302c] rounded-2xl">
            <div className="space-y-6">
              <p className="text-gray-400 text-xl font-medium">
                🚧 IPT Calculator Interface
              </p>
              <p className="font-mono text-sm text-gray-600">
                Multi-step diagnostic en construction
              </p>
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 font-mono text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#2dd4bf] rounded-full animate-pulse"></div>
                  <span>Next development phase</span>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Footer */}
        <footer className="border-t border-[#0d302c] px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <p className="font-mono text-sm text-gray-600">
              © 2024 GENESIS by STRYV Lab — Transformation basée sur la science, pas le hasard.
            </p>
          </div>
        </footer>
      </div>
    );
  }