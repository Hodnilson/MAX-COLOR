import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nós',
  description:
    'Há mais de 15 anos transformando veículos com excelência técnica. Conheça a equipe, trajetória e certificações da MAX COLOR.',
  openGraph: {
    title: 'Sobre Nós | MAX COLOR',
    description: 'Conheça a história, equipe e certificações da MAX COLOR.',
  },
};

export default function SobreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
