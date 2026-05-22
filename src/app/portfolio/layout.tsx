import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfólio',
  description:
    'Explore nossos trabalhos em repintura, envelopamento, polimento e customização automotiva premium. Cada projeto é uma obra de engenharia visual.',
  openGraph: {
    title: 'Portfólio | MAX COLOR',
    description: 'Trabalhos em repintura, envelopamento e customização automotiva premium.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
