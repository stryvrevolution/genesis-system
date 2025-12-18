'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { GenesisFormSchema, GenesisFormData } from './schema';

// Définition des étapes pour la barre de progression
const STEPS = [
  "Vision", "Métabolisme", "Structure", "Neurotype", 
  "Psychologie", "Rythme", "Logistique", "Médical"
];

export default function GenesisInitialisForm() {
  const [step, setStep] = useState(0);
  const { register, handleSubmit, formState: { errors, isValid } } = useForm<GenesisFormData>({
    resolver: zodResolver(GenesisFormSchema),
    mode: "onChange" 
  });

  const onSubmit = async (data: GenesisFormData) => {
    console.log("Envoi à l'IA GENESIS ULTIMATE V3...", data);
    // TODO: Connecter à votre endpoint API (Supabase/Edge Function)
    alert("Données transmises au laboratoire GENESIS.");
  };

  const nextStep = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans selection:bg-yellow-500 selection:text-black">
      <div className="max-w-3xl mx-auto px-4 py-12">
        
        {/* HEADER */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2">
            GENESIS INITIALIS
          </h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest">Analyse Forensique Métabolique</p>
        </div>

        {/* PROGRESS BAR */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-500 mb-2 uppercase font-semibold">
            <span>Début</span>
            <span>{STEPS[step]}</span>
            <span>Fin</span>
          </div>
          <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-500 transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* FORMULAIRE */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-gray-900/50 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm">
          
          {/* --- MODULE 1: VISION --- */}
          {step === 0 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Signalétique & Vision</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-genesis">Genre Biologique</label>
                  <select {...register("gender")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="male">Homme</option>
                    <option value="female">Femme</option>
                  </select>
                  {errors.gender && <p className="error-text">{errors.gender.message}</p>}
                </div>
                <div>
                  <label className="label-genesis">Âge</label>
                  <input type="number" {...register("age", { valueAsNumber: true })} className="input-genesis" placeholder="Ans" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-genesis">Taille (cm)</label>
                  <input type="number" {...register("height", { valueAsNumber: true })} className="input-genesis" />
                </div>
                <div>
                  <label className="label-genesis">Poids (kg)</label>
                  <input type="number" {...register("weight", { valueAsNumber: true })} className="input-genesis" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-genesis">Tour de taille (nombril)</label>
                  <input type="number" {...register("waistCircumference", { valueAsNumber: true })} className="input-genesis" placeholder="cm (Critique IR)" />
                </div>
                <div>
                  <label className="label-genesis">Tour de hanches</label>
                  <input type="number" {...register("hipCircumference", { valueAsNumber: true })} className="input-genesis" placeholder="cm" />
                </div>
              </div>

              <div>
                <label className="label-genesis">Objectif Principal</label>
                <select {...register("goal")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="fat_loss">Perte de gras</option>
                  <option value="muscle_gain">Prise de muscle</option>
                  <option value="recomp">Recomposition (Gras ↓ / Muscle ↑)</option>
                  <option value="health">Santé & Performance</option>
                </select>
                {errors.goal && <p className="error-text">{errors.goal.message}</p>}
              </div>

              <div>
                <label className="label-genesis">Le Déclencheur ("Trigger")</label>
                <textarea 
                  {...register("emotionalTrigger")} 
                  className="input-genesis h-24" 
                  placeholder="Pourquoi est-il IMPÉRATIF de changer maintenant ? Soyez précis."
                />
                {errors.emotionalTrigger && <p className="error-text">{errors.emotionalTrigger.message}</p>}
              </div>
            </div>
          )}

          {/* --- MODULE 2: FORENSIQUE MÉTABOLIQUE --- */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Forensique Métabolique</h2>
              <p className="text-sm text-gray-400 italic mb-4">Ces questions détectent vos freins biochimiques invisibles.</p>

              <div className="space-y-4">
                {/* A. Résistance Insuline */}
                <div>
                  <label className="label-genesis">1h après un repas riche en glucides (pâtes, riz), vous êtes :</label>
                  <select {...register("postMealFatigue")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="none">En pleine forme</option>
                    <option value="slight">Légèrement fatigué</option>
                    <option value="nap_needed">Besoin d'une sieste</option>
                    <option value="food_coma">Coma alimentaire total (Impossible de travailler)</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Fréquence de la faim</label>
                  <select {...register("hungerFrequency")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="gt_4h">Je peux tenir &gt; 4h sans manger</option>
                    <option value="3_4h">Faim toutes les 3-4h (Normal)</option>
                    <option value="lt_2h_intense">Faim intense &lt; 2h après un repas</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Signes cutanés (Multi-choix)</label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {['Acanthosis nigricans (nuque/aiselles)', 'Skin tags', 'Acné résistante'].map((sign) => (
                      <label key={sign} className="flex items-center gap-2 text-sm text-gray-400">
                        <input type="checkbox" value={sign} {...register("skinSigns")} className="accent-[var(--accent)]" />
                        {sign}
                      </label>
                    ))}
                  </div>
                </div>

                {/* B. HPA / Cortisol */}
                <div>
                  <label className="label-genesis">Sensation au réveil (sans caféine) :</label>
                  <select {...register("wakeUpSensation")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="explosive">Explosif / Énergique</option>
                    <option value="diesel">Diesel (30-60 min pour démarrer)</option>
                    <option value="truck_accident">Sensation "percuté par un camion"</option>
                    <option value="impossible">Impossible de sortir du lit</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Réveils nocturnes :</label>
                  <select {...register("nightWaking")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="none">Aucun, je dors d'une traite</option>
                    <option value="occasional">Occasionnels</option>
                    <option value="3am_5am_systematic">Systématiques entre 3h et 5h du matin</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Crash d'énergie dans la journée :</label>
                  <select {...register("energyCrash")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="none">Aucun crash</option>
                    <option value="14h">Crash vers 14h (Post-déjeuner)</option>
                    <option value="17h_19h_brutal">Crash brutal entre 17h-19h</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-3 p-4 border border-gray-700 rounded bg-black/20">
                  <input type="checkbox" {...register("saltCravings")} className="w-5 h-5 accent-[var(--accent)]" />
                  <span className="text-gray-300">J'ai des envies irrépressibles de sel</span>
                </div>

                <div className="flex items-center gap-3 p-4 border border-gray-700 rounded bg-black/20">
                  <input type="checkbox" {...register("dizziness")} className="w-5 h-5 accent-[var(--accent)]" />
                  <span className="text-gray-300">Vertiges en me levant rapidement (Hypotension orthostatique)</span>
                </div>

                {/* C. Thyroïde & Inflammation */}
                <div>
                  <label className="label-genesis">Tolérance au froid (Mains/Pieds) :</label>
                  <select {...register("coldIntolerance")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="normal">Normale</option>
                    <option value="occasional">Parfois froid</option>
                    <option value="always_cold">Extrémités glacées en permanence</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Signes thyroïdiens (Multi-choix)</label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {['Sourcils éclaircis (Queen Anne sign)', 'Chute de cheveux', 'Peau sèche'].map((sign) => (
                      <label key={sign} className="flex items-center gap-2 text-sm text-gray-400">
                        <input type="checkbox" value={sign} {...register("hairEyebrows")} className="accent-[var(--accent)]" />
                        {sign}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-genesis">Transit intestinal</label>
                  <select {...register("transit")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="daily">Quotidien régulier</option>
                    <option value="constipation">Constipation fréquente</option>
                    <option value="diarrhea">Diarrhées / Transit accéléré</option>
                  </select>
                </div>

                <div>
                  <label className="label-genesis">Ballonnements</label>
                  <select {...register("bloating")} className="input-genesis">
                    <option value="">Sélectionner...</option>
                    <option value="never">Jamais</option>
                    <option value="post_meal">Après les repas</option>
                    <option value="pregnant_evening">Ventre gonflé le soir (comme enceinte)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* --- MODULE 3: MORPHOTYPE & STRUCTURE --- */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Morphotype & Structure</h2>
              
              <div>
                <label className="label-genesis">Test du Poignet (Structure Osseuse)</label>
                <p className="text-xs text-gray-500 mb-2">Entourez votre poignet avec pouce et majeur de l'autre main.</p>
                <select {...register("wristSize")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="overlap">Mes doigts se chevauchent (Structure Fine / Ectomorphe)</option>
                  <option value="touch">Mes doigts se touchent à peine (Structure Moyenne / Mésomorphe)</option>
                  <option value="gap">Mes doigts ne se touchent pas (Structure Large / Endomorphe)</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Historique Poids Adolescent (16 ans)</label>
                <select {...register("teenBodyType")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="skinny">Très maigre / Difficile de prendre du poids</option>
                  <option value="athletic">Athlétique / Normal</option>
                  <option value="chubby">Tendance au surpoids / Rondeurs</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Zone de stockage prioritaire</label>
                <p className="text-xs text-yellow-500/80 mb-2">⚠ Détermine votre profil hormonal (Insuline vs Œstrogènes).</p>
                <select {...register("fatStorage")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="belly">Ventre & Torse (Profil Androïde - Risque IR élevé)</option>
                  <option value="hips_thighs">Hanches & Cuisses (Profil Gynoïde - Protection métabolique)</option>
                  <option value="uniform">Partout uniformément</option>
                </select>
              </div>
            </div>
          )}

          {/* --- MODULE 4: NEUROTYPE BRAVERMAN --- */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Neurotype & Cerveau</h2>
              
              <div>
                <label className="label-genesis">Face à un nouveau programme complexe :</label>
                <select {...register("newProgramReaction")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="A">Je suis excité, je veux commencer tout de suite et fort (Dopamine)</option>
                  <option value="B">J'ai besoin de tout analyser et comprendre la logique avant (Acétylcholine)</option>
                  <option value="C">Je préfère suivre une structure claire, étape par étape (GABA)</option>
                  <option value="D">Je veux que ce soit fun et varié, sinon je m'ennuie (Sérotonine)</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Votre style d'entraînement naturel :</label>
                <select {...register("trainingStyle")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="A">Lourd, Explosif, HIIT, Compétition</option>
                  <option value="B">Technique, Mouvements complexes, CrossFit</option>
                  <option value="C">Bodybuilding classique, Séries régulières, Tempo contrôlé</option>
                  <option value="D">Activités de groupe, Endurance, Yoga, Circuits variés</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Tolérance à la routine :</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 p-3 border border-gray-700 rounded bg-black/40 w-full cursor-pointer hover:border-white/30">
                    <input type="radio" value="A" {...register("routineTolerance")} className="accent-[var(--accent)]" />
                    <span className="text-sm text-gray-300">Je m'ennuie si je fais la même séance 2 semaines de suite.</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-gray-700 rounded bg-black/40 w-full cursor-pointer hover:border-white/30">
                    <input type="radio" value="B" {...register("routineTolerance")} className="accent-[var(--accent)]" />
                    <span className="text-sm text-gray-300">J'aime répéter les mêmes mouvements pour progresser.</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* --- MODULE 5: PSYCHOLOGIE & ADHÉRENCE --- */}
          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Psychologie de l'Échec</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-genesis">Tentatives passées sérieuses</label>
                  <input type="number" {...register("pastFailures", { valueAsNumber: true })} className="input-genesis" placeholder="0, 3, 10..." />
                </div>
                <div>
                  <label className="label-genesis">Niveau de confiance (1-10)</label>
                  <input type="number" {...register("selfEfficacy", { valueAsNumber: true })} min="1" max="10" className="input-genesis" placeholder="Capacité à tenir 12 sem." />
                </div>
              </div>

              <div>
                <label className="label-genesis">Gestion de l'écart ("All-or-Nothing")</label>
                <p className="text-xs text-gray-400 mb-2">⚠ Facteur #1 d'abandon des programmes.</p>
                <select {...register("allOrNothing")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="resume_next_meal">Je reprends le plan au repas suivant (Flexibilité)</option>
                  <option value="lost_finish_fridge">"Foutu pour foutu", je finis le paquet/frigo et je reprends lundi</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Causes principales des échecs passés (Multi-choix)</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {['Faim incontrôlable', 'Programme trop complexe', 'Manque de temps', 'Stress / Émotions', 'Blessure', 'Ennui'].map((reason) => (
                    <label key={reason} className="flex items-center gap-2 text-sm text-gray-400">
                      <input type="checkbox" value={reason} {...register("failureReasons")} className="accent-[var(--accent)]" />
                      {reason}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* --- MODULE 6: CHRONOBIOLOGIE --- */}
          {step === 5 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Chronobiologie</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-genesis">Réveil Naturel</label>
                  <input type="time" {...register("wakeTime")} className="input-genesis" />
                </div>
                <div>
                  <label className="label-genesis">Coucher Habituel</label>
                  <input type="time" {...register("sleepTime")} className="input-genesis" />
                </div>
              </div>

              <div>
                <label className="label-genesis">Pic d'énergie mentale</label>
                <select {...register("peakEnergy")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="morning">Matin (Lève-tôt)</option>
                  <option value="afternoon">Après-midi</option>
                  <option value="evening">Soir / Nuit (Couche-tard)</option>
                </select>
              </div>

              <div className="p-4 border border-white/10 bg-white/5 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" {...register("shiftWork")} className="w-5 h-5 accent-[var(--accent)]" />
                  <div>
                    <span className="text-white font-medium">Travail posté / Horaires décalés / Nuit</span>
                    <p className="text-xs text-gray-400">Cochez si vous travaillez de nuit ou en 3x8 (Impact hormonal majeur).</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* --- MODULE 7: INFRASTRUCTURE & LOGISTIQUE --- */}
          {step === 6 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-semibold text-white mb-6">Logistique & Environnement</h2>
              
              <div>
                <label className="label-genesis">Typologie Environnement Social</label>
                <select {...register("environment")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="total_support">Soutien Total (Mon entourage fait le plan avec moi)</option>
                  <option value="chef">Chef d'Orchestre (Je cuisine, ils mangent ce que je fais)</option>
                  <option value="double_menu">Double Menu (Je dois cuisiner 2 plats différents)</option>
                  <option value="sabotage">Sabotage / Tentation (Critiques, malbouffe à la maison)</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Temps disponible Cuisine (par jour)</label>
                <select {...register("kitchenTime")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="lt_15min">Express (&lt; 15 min)</option>
                  <option value="30_60min">Standard (30-60 min)</option>
                  <option value="1h_plus">Passionné (1h+)</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Équipement disponible</label>
                <select {...register("equipment")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="commercial_gym">Salle de sport commerciale complète</option>
                  <option value="home_gym">Home Gym (Barre, Rack, Haltères)</option>
                  <option value="bodyweight">Poids du corps / Élastiques / Minimaliste</option>
                </select>
              </div>

              <div>
                <label className="label-genesis">Budget Nutrition (Mensuel, hors coaching)</label>
                <select {...register("budget")} className="input-genesis">
                  <option value="">Sélectionner...</option>
                  <option value="tight">Serré (&lt; 200€)</option>
                  <option value="comfortable">Confortable (400-600€)</option>
                  <option value="unlimited">Illimité (Bio, Suppléments premium)</option>
                </select>
              </div>
            </div>
          )}
          
          {/* --- MODULE 8: MÉDICAL --- */}
          {step === 7 && (
             <div className="space-y-6 animate-fadeIn">
               <h2 className="text-2xl font-semibold text-white mb-6">Médical & Sécurité</h2>
               
               <div className="bg-yellow-900/20 p-4 rounded border border-yellow-700/50 mb-4">
                 <p className="text-sm text-yellow-200">
                   🔒 Vos données sont cryptées. Ces informations servent uniquement à vérifier les contre-indications et adapter les suppléments.
                 </p>
               </div>

               <div>
                  <label className="label-genesis">Pathologies diagnostiquées</label>
                  <textarea 
                    {...register("pathologies")} 
                    className="input-genesis h-20" 
                    placeholder="Ex: Diabète Type 2, SOPK, Hypothyroïdie Hashimoto, Hypertension..." 
                  />
               </div>

               <div>
                  <label className="label-genesis">Médicaments en cours</label>
                  <p className="text-xs text-gray-500 mb-2">
                    Indispensable car certains médicaments (Bêta-bloquants, Antidépresseurs, Corticoïdes) modifient le métabolisme de base.
                  </p>
                  <textarea 
                    {...register("medications")} 
                    className="input-genesis h-20" 
                    placeholder="Nom des molécules et dosage..." 
                  />
               </div>

               <div>
                  <label className="label-genesis">Blessures actuelles ou récurrentes</label>
                  <textarea 
                    {...register("injuries")} 
                    className="input-genesis h-20" 
                    placeholder="Ex: Hernie discale L4-L5, Tendinite épaule droite..." 
                  />
               </div>
             </div>
          )}

          {/* NAVIGATION FOOTER */}
          <div className="flex justify-between pt-6 border-t border-gray-800">
            <button 
              type="button" 
              onClick={prevStep}
              disabled={step === 0}
              className={`px-6 py-2 rounded font-medium transition ${step === 0 ? 'opacity-0' : 'text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500'}`}
            >
              Retour
            </button>
            
            {step < STEPS.length - 1 ? (
              <button 
                type="button" 
                onClick={nextStep}
                className="px-8 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition transform hover:translate-x-1"
              >
                Suivant
              </button>
            ) : (
              <button 
                type="submit" 
                className="px-10 py-3 bg-gradient-to-r from-yellow-500 to-yellow-700 text-white font-bold rounded shadow-lg shadow-yellow-900/20 transform hover:scale-105 transition"
              >
                LANCER L'ANALYSE IA
              </button>
            )}
          </div>

        </form>
      </div>
      
      {/* Styles CSS injectés (si pas de fichier CSS séparé) */}
      <style jsx global>{`
        .label-genesis { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 500; color: #d1d5db; }
        .input-genesis { width: 100%; background-color: #000; border: 1px solid #374151; color: #fff; padding: 0.75rem; border-radius: 0.375rem; outline: none; transition: border-color 0.2s; }
        .input-genesis:focus { border-color: #eab308; ring: 1px solid #eab308; }
        .error-text { color: #ef4444; font-size: 0.75rem; margin-top: 0.25rem; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
}




