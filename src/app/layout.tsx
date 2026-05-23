import type { Metadata } from 'next';
import { Manrope, JetBrains_Mono } from 'next/font/google';
import { GlassNavbar } from '@/components/GlassNavbar/GlassNavbar';
import { Footer } from '@/components/Footer/Footer';
import { ToastProvider } from '@/components/Toast/Toast';
import '@/styles/globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MAX COLOR — Pintura e Customização Automotiva Premium',
    template: '%s | MAX COLOR',
  },
  description:
    'Transformamos superfícies em obras de engenharia visual. Repintura, envelopamento e customização automotiva de alto padrão.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'MAX COLOR — Pintura e Customização Automotiva Premium',
    description: 'Transformamos superfícies em obras de engenharia visual.',
    type: 'website',
    siteName: 'MAX COLOR',
    locale: 'pt_BR',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MAX COLOR — Pintura e Customização Automotiva Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAX COLOR — Pintura e Customização Automotiva Premium',
    description: 'Transformamos superfícies em obras de engenharia visual.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${jetbrainsMono.variable}`}>
      <body>
        <div className="orbsLayer" aria-hidden="true">
          <div className="orb orb1" />
          <div className="orb orb2" />
          <div className="orb orb3" />
        </div>
        <ToastProvider>
          <GlassNavbar />
          {children}
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
