import styles from './SectionLabel.module.css';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return <span className={[styles.label, className].filter(Boolean).join(' ')}>{children}</span>;
}
