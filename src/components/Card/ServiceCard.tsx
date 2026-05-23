'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '../Button/Button';
import { Tag } from '../Tag/Tag';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  priceTag?: string;
  onQuote?: () => void;
  onLearnMore?: () => void;
}

export function ServiceCard({
  image,
  imageAlt,
  title,
  description,
  priceTag,
  onQuote,
  onLearnMore,
}: ServiceCardProps) {
  return (
    <motion.article
      className={styles.card}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className={styles.imageWrap}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className={styles.gradient} aria-hidden />
      </div>
      <div className={styles.body}>
        {priceTag && <Tag label={priceTag} />}
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          {onLearnMore && (
            <Button variant="ghost" onClick={onLearnMore}>
              Saiba Mais
            </Button>
          )}
          {onQuote && (
            <Button variant="primary" onClick={onQuote}>
              Orçamento
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
