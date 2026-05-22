'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Tag } from '@/components/Tag/Tag';
import { Modal } from '@/components/Modal/Modal';
import { SectionLabel } from '@/components/SectionLabel/SectionLabel';
import styles from './portfolio.module.css';

type BezierDef = [number, number, number, number];
const smooth: BezierDef = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: smooth } },
};

// ── Data ─────────────────────────────────────────────────────────
const categories = ['Todos', 'Repintura', 'Envelopamento', 'Polimento', 'Customização'] as const;

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  specs: string[];
}

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'BMW Série 3 — Arctic Blue Metallic',
    category: 'Repintura',
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=75',
    description:
      'Repintura completa com acabamento metalizado de alta profundidade. Três camadas de verniz cerâmico para brilho duradouro.',
    specs: ['Tinta PPG Envirobase', '3 camadas de verniz', 'Garantia 5 anos'],
  },
  {
    id: '2',
    title: 'Ferrari 488 — Rosso Corsa Wrap',
    category: 'Envelopamento',
    image:
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=75',
    description:
      'Envelopamento premium com película Avery Dennison Supreme Wrapping Film, acabamento ultra-brilhante.',
    specs: ['Avery Dennison SW900', 'Acabamento glossy', 'Proteção UV 8 anos'],
  },
  {
    id: '3',
    title: 'Porsche 911 — Piano Black Finish',
    category: 'Polimento',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=75',
    description:
      'Polimento cristalizado em 5 etapas com nanotecnologia para reflexo espelhado perfeito.',
    specs: ['5 etapas de correção', 'Coating cerâmico 9H', 'Durabilidade 3 anos'],
  },
  {
    id: '4',
    title: 'Range Rover — Satin Gold Edition',
    category: 'Customização',
    image:
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=800&q=75',
    description:
      'Customização exclusiva com pintura satin gold e detalhes em preto acetinado nos apliques.',
    specs: ['Tinta Axalta Cromax', 'Acabamento satin', 'Detalhes hand-painted'],
  },
  {
    id: '5',
    title: 'Mercedes-Benz C63 — Matte Military Green',
    category: 'Envelopamento',
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=75',
    description:
      'Envelopamento militar verde fosco com proteção anti-risco e acabamento tátil único.',
    specs: ['3M 2080 Matte', 'Acabamento fosco', 'Proteção PPF parcial'],
  },
  {
    id: '6',
    title: 'Audi RS5 — Nardo Grey Restoration',
    category: 'Repintura',
    image:
      'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=800&q=75',
    description:
      'Restauração completa da pintura original Nardo Grey com correção de micro-riscos e selagem.',
    specs: ['Standox Basecoat', '2 camadas de clear', 'Polimento final 3 etapas'],
  },
  {
    id: '7',
    title: 'Lamborghini Huracán — Chrome Delete',
    category: 'Customização',
    image:
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=75',
    description:
      'Chrome delete completo com envelopamento dos apliques cromados em preto piano e detalhes roxo.',
    specs: ['Inozetek Super Gloss', 'Chrome delete total', 'Detalhes personalizados'],
  },
  {
    id: '8',
    title: 'Tesla Model 3 — Ceramic Shield',
    category: 'Polimento',
    image:
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=75',
    description:
      'Polimento corretivo seguido de aplicação de coating cerâmico Gtechniq Crystal Serum Ultra.',
    specs: ['Gtechniq CSU', 'Dureza 10H', 'Hidrofobicidade extrema'],
  },
];

// ── Page ─────────────────────────────────────────────────────────
export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  const filtered =
    activeFilter === 'Todos'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* ── Hero Header ──────────────────────────── */}
      <section className={styles.hero} aria-label="Portfólio">
        <div className={styles.heroSpotlight} aria-hidden="true" />
        <div className="container">
          <motion.div
            ref={headerRef}
            className={styles.headerInner}
            variants={containerVariants}
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Nossos Trabalhos</SectionLabel>
            </motion.div>
            <motion.h1 className={styles.title} variants={itemVariants}>
              Portfólio de <span className={styles.accent}>Excelência</span>
            </motion.h1>
            <motion.p className={styles.subtitle} variants={itemVariants}>
              Cada projeto é uma obra de engenharia visual. Explore nossos trabalhos mais recentes
              em pintura, envelopamento e customização automotiva premium.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Filters + Grid ───────────────────────── */}
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.filters} role="group" aria-label="Filtrar por categoria">
            {categories.map((cat) => (
              <Tag
                key={cat}
                label={cat}
                active={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
              />
            ))}
          </div>

          <motion.div
            ref={gridRef}
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            animate={gridInView ? 'visible' : 'hidden'}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className={styles.card}
                variants={itemVariants}
                custom={i}
                layout
              >
                <button
                  className={styles.cardLink}
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Ver detalhes: ${item.title}`}
                >
                  <div
                    className={styles.cardBg}
                    style={{
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className={styles.cardOverlay} aria-hidden="true" />
                  <div className={styles.cardMeta}>
                    <span className={styles.cardCategory}>{item.category}</span>
                    <span className={styles.cardTitle}>{item.title}</span>
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox Modal ────────────────────────── */}
      <Modal
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title}
      >
        {selectedItem && (
          <div className={styles.modalContent}>
            <div
              className={styles.modalImage}
              style={{
                backgroundImage: `url(${selectedItem.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className={styles.modalBody}>
              <span className={styles.modalCategory}>{selectedItem.category}</span>
              <p className={styles.modalDesc}>{selectedItem.description}</p>
              <div className={styles.modalSpecs}>
                <span className={styles.modalSpecsTitle}>Especificações Técnicas</span>
                <ul className={styles.specsList}>
                  {selectedItem.specs.map((spec) => (
                    <li key={spec} className={styles.specItem}>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
