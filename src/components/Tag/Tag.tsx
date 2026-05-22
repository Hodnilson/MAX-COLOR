'use client';

import styles from './Tag.module.css';

interface TagProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function Tag({ label, active, onClick }: TagProps) {
  const As = onClick ? 'button' : 'span';

  return (
    <As
      className={[styles.tag, active && styles.active].filter(Boolean).join(' ')}
      onClick={onClick}
      {...(As === 'button' ? { 'aria-pressed': active, type: 'button' as const } : {})}
    >
      {label}
    </As>
  );
}
