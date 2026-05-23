'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  inView: boolean;
  className?: string;
}

export function AnimatedCounter({ value, inView, className }: AnimatedCounterProps) {
  const suffix = value.replace(/[\d.]/g, '');
  const target = parseFloat(value);
  const isFloat = value.includes('.');
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 50, damping: 14 });
  const display = useTransform(
    spring,
    (v) => (isFloat ? v.toFixed(1) : Math.round(v).toString()) + suffix,
  );

  useEffect(() => {
    if (inView) mv.set(target);
  }, [inView, target, mv]);

  return <motion.span className={className}>{display}</motion.span>;
}
