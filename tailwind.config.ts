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
        background: '#050505',
        surface: '#0E0E0E',
        ekklo: '#8FA6B8',
        
        // Textes
        primary: '#F2F2F2',
        secondary: '#9CA3AF',
        muted: '#404040',
        
        // Accent unique
        accent: 'var(--accent)'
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
            boxShadow: '0 0 20px rgba(0, 200, 224, 1), 0 0 40px rgba(0, 200, 224, 0.8), inset 0 0 20px rgba(0, 200, 224, 0.4)',
          },
          '50%': { 
            opacity: '0.8',
            boxShadow: '0 0 30px rgba(0, 200, 224, 1), 0 0 60px rgba(0, 200, 224, 1), inset 0 0 30px rgba(0, 200, 224, 0.6)',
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
      }
    },
  },
  plugins: [],
};
export default config;