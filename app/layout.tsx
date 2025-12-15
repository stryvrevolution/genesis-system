import { Manrope, Syne, Saira, Gruppo } from 'next/font/google';
import "./globals.css";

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
      <body className="bg-[#050505] text-[#F2F2F2] antialiased selection:bg-white selection:text-black overflow-x-hidden font-sans font-light">
        {/* Overlay de grain (Texture) */}
        <div className="noise-overlay"></div>
        
        {children}
      </body>
    </html>
  );
}