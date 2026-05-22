import styles from './Card.module.css';

interface CardProps {
  children: React.ReactNode;
  elevated?: boolean;
  className?: string;
}

export function Card({ children, elevated, className }: CardProps) {
  return (
    <div
      className={[styles.card, elevated && styles.elevated, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
