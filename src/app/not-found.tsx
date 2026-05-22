'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Car } from 'lucide-react';
import { Button } from '@/components/Button/Button';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-base)',
        padding: '2rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          textAlign: 'center',
        }}
      >
        <Car size={48} style={{ color: 'var(--color-primary)', opacity: 0.7 }} aria-hidden="true" />
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '480px' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--fs-label-caps)',
              letterSpacing: 'var(--ls-caps)',
              textTransform: 'uppercase' as const,
              color: 'var(--color-primary)',
            }}
          >
            Erro 404
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 6vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: 'var(--color-on-surface)',
            }}
          >
            Página não encontrada
          </h1>
          <p
            style={{
              color: 'var(--color-on-surface-muted)',
              fontSize: 'var(--fs-body-lg)',
              lineHeight: 1.6,
            }}
          >
            Esta rota não existe no nosso showroom. Volte para a home e explore nossos serviços.
          </p>
        </div>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button variant="primary">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para o início
            </span>
          </Button>
        </Link>
      </motion.div>
    </section>
  );
}
