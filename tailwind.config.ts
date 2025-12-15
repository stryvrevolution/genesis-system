import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Quasars (Monochrome & Profond)
        background: '#050505', // Le noir "Quasars" (pas 100% noir, très léger gris chaud)
        surface: '#0E0E0E',    // Pour les cartes ou sections secondaires
        
        // Textes
        primary: '#F2F2F2',    // Blanc cassé (plus doux pour les yeux)
        secondary: '#9CA3AF',  // Gris moyen pour les paragraphes
        muted: '#404040',      // Gris foncé pour les bordures subtiles
        
        // Brand colors (pour les composants)
        brand: {
          primary: '#4B6BFB',   // Bleu principal (75, 107, 251)
          secondary: '#7B4BFB', // Violet secondaire (123, 75, 251)
        },
        
        // Accents (Optionnel, pour les rares touches de couleur)
        accent: {
          blue: '#2E5CFF', // Le bleu électrique parfois utilisé
          glow: 'rgba(255, 255, 255, 0.1)' // Lueur blanche
        }
      },
      fontFamily: {
        // Tu devras configurer ces variables dans ton layout (voir étape 2 plus bas)
        sans: ['var(--font-gruppo)', 'sans-serif'], // Pour le texte courant (Gruppo Regular)
        display: ['"Saira"', 'sans-serif'], // Pour les TITRES (Saira avec weight 230 et width 112.5)
        saira: ['"Saira"', 'var(--font-saira)', 'sans-serif'], // Pour le titre principal (Saira avec weight 230 et width 112.5)
      },
      backgroundImage: {
        // Gradient subtil style "lumière divine" plutôt que "néon cyber"
        'hero-glow': 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.08) 0%, rgba(5, 5, 5, 0) 60%)',
        'noise': "url('https://grainy-gradients.vercel.app/noise.svg')", // Texture de grain
      },
      letterSpacing: {
        tighter: '-0.04em', // Pour les gros titres serrés
        widest: '0.2em',    // Pour les petits labels en majuscules
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'electric-pulse': 'electric-pulse 0.15s ease-in-out infinite',
        'heartbeat': 'heartbeat 1s ease-in-out infinite',
        'shockwave': 'shockwave 1s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'scan': 'scan 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'electric-pulse': {
          '0%, 100%': { 
            opacity: '1',
            boxShadow: '0 0 20px rgba(59, 130, 246, 1), 0 0 40px rgba(59, 130, 246, 0.8), inset 0 0 20px rgba(59, 130, 246, 0.4)',
          },
          '50%': { 
            opacity: '0.8',
            boxShadow: '0 0 30px rgba(59, 130, 246, 1.2), 0 0 60px rgba(59, 130, 246, 1), inset 0 0 30px rgba(59, 130, 246, 0.6)',
          },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '5%': { transform: 'scale(1.05)' },
          '10%': { transform: 'scale(1)' },
          '15%': { transform: 'scale(1.03)' },
          '20%': { transform: 'scale(1)' },
        },
        shockwave: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        scan: {
          '0%, 100%': { top: '0%', opacity: '0' },
          '10%, 90%': { opacity: '1' },
          '50%': { top: '100%', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
};
export default config;