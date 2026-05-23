'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  loading,
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      className={[styles.btn, styles[variant], className].filter(Boolean).join(' ')}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.035 } : undefined}
      whileTap={!isDisabled ? { scale: 0.965 } : undefined}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {loading && <Loader2 className={styles.spinner} size={16} aria-hidden />}
      <span className={loading ? styles.loadingText : undefined}>{children}</span>
    </motion.button>
  );
}
