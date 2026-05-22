import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Serviços',
  description:
    'Repintura total, envelopamento premium, polimento cristalizado e customização exclusiva. Serviços automotivos de alto padrão com materiais certificados.',
  openGraph: {
    title: 'Serviços | MAX COLOR',
    description: 'Repintura, envelopamento, polimento e customização automotiva premium.',
  },
};

export default function ServicosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
