'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './PortfolioCard.module.css';

interface PortfolioCardProps {
  image: string;
  imageAlt: string;
  title: string;
  category: string;
  onClick?: () => void;
}

export function PortfolioCard({ image, imageAlt, title, category, onClick }: PortfolioCardProps) {
  return (
    <motion.button
      className={styles.card}
      onClick={onClick}
      aria-label={`Ver ${title}`}
      whileHover={{ scale: 1.02, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
      whileTap={{ scale: 0.99 }}
    >
      <div className={styles.imageWrap}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className={styles.overlay} aria-hidden />
        <div className={styles.meta}>
          <span className={styles.category}>{category}</span>
          <span className={styles.title}>{title}</span>
        </div>
      </div>
    </motion.button>
  );
}
