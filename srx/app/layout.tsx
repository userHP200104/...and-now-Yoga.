import type { Metadata } from 'next';
import { Fraunces, DM_Sans, Montserrat, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/src/components/Navbar';
import { BRAND_MANIFEST } from '@/config/brand.manifest';
import './globals.css';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', axes: ['SOFT', 'WONK'] });
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
const montserrat = Montserrat({ subsets: ['latin'], weight: ['700'], variable: '--font-logo' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: `${BRAND_MANIFEST.wordmark} — Classical Hatha Yoga`,
  description: BRAND_MANIFEST.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
