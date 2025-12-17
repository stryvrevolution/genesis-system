"use client"

import { useState } from 'react'
import type { Questionnaire } from './types'

// Import avec assertion de type
const calculatorData = require('@/lib/questionnaires/ipt-calculator.json') as Questionnaire

type Answer = string | number | string[]

interface Answers {
  [key: string]: Answer
}

export default function IPTCalculator() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [showResults, setShowResults] = useState(false)

  const sections = calculatorData.sections
  const currentSection = sections[currentStep]
  const progress = ((currentStep + 1) / sections.length) * 100

  const handleAnswer = (questionId: string, value: Answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const canProceed = () => {
    return currentSection.questions.every(q => 
      answers[q.id] !== undefined && answers[q.id] !== ''
    )
  }

  const handleNext = () => {
    if (currentStep < sections.length - 1) {
      setCurrentStep(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setShowResults(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const calculateIPT = () => {
    let totalScore = 0
    let maxScore = 0

    sections.forEach(section => {
      section.questions.forEach(question => {
        const answer = answers[question.id]
        maxScore += 10

        if (question.type === 'select' || question.type === 'radio') {
          if (answer === 'yes' || answer === 'high') totalScore += 3
          else if (answer === 'medium') totalScore += 7
          else if (answer === 'low' || answer === 'no') totalScore += 10
        } else if (question.type === 'number') {
          totalScore += 7
        } else {
          totalScore += 5
        }
      })
    })

    return Math.round((totalScore / maxScore) * 100)
  }

  if (showResults) {
    const iptScore = calculateIPT()
    
    return (
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/40 border border-[#00ff41]/30 rounded-full mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 bg-[#00ff41] rounded-full"></div>
            <span className="font-mono text-xs text-[#00ff41] font-semibold tracking-wider">RÉSULTAT IPT</span>
          </div>
          
          <div className="mb-8">
            <div className="inline-block">
              <div className="text-8xl font-bold font-mono text-[#00ff41] mb-2">
                {iptScore}
              </div>
              <div className="text-xl text-gray-500 font-mono">/100</div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-4 font-mono tracking-tight">
            TON INDEX POTENTIEL TRANSFORMATION
          </h2>
          
          <p className="font-mono text-base text-gray-400 max-w-2xl mx-auto leading-relaxed tracking-wide">
            {iptScore >= 70 
              ? "EXCELLENT POTENTIEL. TES CONDITIONS SONT OPTIMALES POUR UNE TRANSFORMATION RÉUSSIE."
              : iptScore >= 50
              ? "POTENTIEL MODÉRÉ. PLUSIEURS FREINS À ADRESSER POUR MAXIMISER TES RÉSULTATS."
              : "POTENTIEL LIMITÉ. DES FREINS IMPORTANTS BLOQUENT TA PROGRESSION — C'EST EXACTEMENT CE QUE GENESIS RÉSOUT."}
          </p>
        </div>

        <div className="bg-black/20 backdrop-blur-sm border border-white/5 rounded-lg p-10 hover:border-[#00ff41]/30 transition-all">
          <h3 className="text-2xl font-bold text-white mb-4 font-mono tracking-tight">
            PROCHAINE ÉTAPE : DIAGNOSTIC COMPLET
          </h3>
          <p className="font-mono text-sm text-gray-400 mb-6 leading-relaxed tracking-wide">
            Ce score est une première estimation. Pour identifier TES freins spécifiques 
            et recevoir ton protocole personnalisé, passe au Diagnostic Complet (75 questions).
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-[#00ff41] text-[#030504] font-mono font-semibold rounded-lg hover:bg-[#00e639] transition-all shadow-lg shadow-[#00ff41]/30 uppercase tracking-wider text-sm">
              Débloquer Diagnostic Complet (197€)
            </button>
            <button 
              onClick={() => {
                setShowResults(false)
                setCurrentStep(0)
                setAnswers({})
              }}
              className="px-8 py-4 bg-black/20 backdrop-blur-sm border-2 border-white/20 text-white font-mono font-semibold rounded-lg hover:border-[#00ff41]/40 transition-all uppercase tracking-wider text-sm"
            >
              Recommencer le test
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-gray-500 tracking-wider uppercase">
            Étape {currentStep + 1}/{sections.length}
          </span>
          <span className="font-mono text-xs text-[#00ff41] font-bold tracking-wider">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-[#00ff41] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Section title */}
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 font-mono tracking-tight">
          {currentSection.title.toUpperCase()}
        </h2>
        {currentSection.description && (
          <p className="font-mono text-sm text-gray-400 tracking-wide">{currentSection.description.toUpperCase()}</p>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-6 mb-12">
        {currentSection.questions.map((question) => (
          <div key={question.id} className="bg-black/20 backdrop-blur-sm border border-white/5 rounded-lg p-6 hover:border-[#00ff41]/30 transition-all">
            <label className="block mb-4">
              <span className="text-base font-semibold text-white mb-2 block font-mono tracking-tight">
                {question.label}
                {question.required && <span className="text-[#00ff41] ml-1">*</span>}
              </span>
              {question.helper && (
                <span className="text-xs text-gray-500 font-mono tracking-wide">{question.helper}</span>
              )}
            </label>

            {question.type === 'text' && (
              <input
                type="text"
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
                placeholder={question.placeholder || ''}
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-[#00ff41] transition-colors text-white font-mono text-sm placeholder-gray-500"
              />
            )}

            {question.type === 'email' && (
              <input
                type="email"
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
                placeholder={question.placeholder || ''}
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-[#00ff41] transition-colors text-white font-mono text-sm placeholder-gray-500"
              />
            )}

            {question.type === 'number' && (
              <div className="relative">
                <input
                  type="number"
                  value={(answers[question.id] as number) || ''}
                  onChange={(e) => handleAnswer(question.id, parseFloat(e.target.value))}
                  placeholder={question.placeholder || ''}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-[#00ff41] transition-colors text-white font-mono text-sm placeholder-gray-500"
                />
                {question.unit && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-xs">
                    {question.unit}
                  </span>
                )}
              </div>
            )}

            {question.type === 'select' && question.options && (
              <select
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-[#00ff41] transition-colors text-white font-mono text-sm"
              >
                <option value="" className="bg-[#030504] text-gray-500">Sélectionne une option</option>
                {question.options.map((option) => (
                  <option key={option.value} value={option.value} className="bg-[#030504] text-white">
                    {option.label}
                  </option>
                ))}
              </select>
            )}

            {question.type === 'radio' && question.options && (
              <div className="space-y-2">
                {question.options.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 p-4 bg-black/10 border border-white/5 rounded-lg cursor-pointer hover:border-[#00ff41]/40 transition-all"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.value}
                      checked={answers[question.id] === option.value}
                      onChange={(e) => handleAnswer(question.id, e.target.value)}
                      className="w-4 h-4 text-[#00ff41] focus:ring-[#00ff41] bg-black/20 border-white/20"
                    />
                    <span className="text-sm text-gray-300 font-mono">{option.label}</span>
                  </label>
                ))}
              </div>
            )}

            {question.type === 'textarea' && (
              <textarea
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
                placeholder={question.placeholder || ''}
                rows={4}
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-[#00ff41] transition-colors resize-none text-white font-mono text-sm placeholder-gray-500"
              />
            )}
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="px-6 py-3 bg-black/20 backdrop-blur-sm border-2 border-white/20 text-gray-400 font-mono font-semibold rounded-lg hover:border-[#00ff41]/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all uppercase tracking-wider text-sm"
        >
          ← Précédent
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className="px-8 py-3 bg-[#00ff41] text-[#030504] font-mono font-semibold rounded-lg hover:bg-[#00e639] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#00ff41]/30 uppercase tracking-wider text-sm"
        >
          {currentStep === sections.length - 1 ? 'Voir mon IPT →' : 'Suivant →'}
        </button>
      </div>
    </div>
  )
}