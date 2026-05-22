import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Solicite um orçamento personalizado para repintura, envelopamento ou customização do seu veículo. Resposta em até 2 horas úteis.',
  openGraph: {
    title: 'Contato | MAX COLOR',
    description: 'Solicite um orçamento. Resposta em até 2 horas úteis.',
  },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
