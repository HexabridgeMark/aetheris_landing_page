import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: 'italic',
});

export const metadata: Metadata = {
  title: 'Aetheris | Autonomous Commercial Energy Orchestration',
  description: 'AI-powered carbon-intelligent energy optimization platform for commercial enterprises.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans antialiased bg-[#0A0A0C] text-[#E2E8F0] selection:bg-[#D4AF37]/25 select-none" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
