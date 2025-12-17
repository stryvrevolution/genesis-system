import { Manrope, Syne, Saira, Gruppo } from 'next/font/google';
import "./globals.css";
import Header from "@/components/Header";
import LiquidGlassFilter from "@/components/ui/LiquidGlassFilter";
import { FingerprintDock } from "@/components/ui/FingerprintDock";

// 1. Font pour le texte courant (Lisible, propre)
const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '600'],
  display: 'swap',
});

// 1b. Font Gruppo pour le texte courant
const gruppo = Gruppo({ 
  subsets: ['latin'],
  variable: '--font-gruppo',
  weight: ['400'],
  display: 'swap',
});

// 2. Font pour les TITRES (Large, Impactante, style Quasars)
const syne = Syne({ 
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '700', '800'],
  display: 'swap',
});

// 3. Font Saira pour le titre principal
const saira = Saira({ 
  subsets: ['latin'],
  variable: '--font-saira',
  weight: ['500'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${manrope.variable} ${syne.variable} ${saira.variable} ${gruppo.variable}`}>
      <body className="text-[#F2F2F2] antialiased selection:bg-white selection:text-black overflow-x-hidden font-sans font-light">
        {/* SVG Filter pour réfraction liquid glass - Invisible, utilisé uniquement via filter: url() */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          <defs>
            <filter id="glass-displacement" x="0%" y="0%" width="100%" height="100%">
              {/* Turbulence lente pour effet de verre organique */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.04 0.08"
                numOctaves="2"
                result="turbulence"
              />
              {/* Displacement map - Scale très faible (2-4 max) */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="turbulence"
                scale="3"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <LiquidGlassFilter />
        
        <Header />
        <main style={{ paddingTop: "72px", position: 'relative', zIndex: 1 }}>
          {children}
        </main>
        <FingerprintDock />
      </body>
    </html>
  );
}