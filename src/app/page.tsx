'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { Award, BadgeCheck, Car, ChevronRight, Shield } from 'lucide-react';
import { Button } from '@/components/Button/Button';
import { AnimatedCounter } from '@/components/AnimatedCounter/AnimatedCounter';
import { SectionLabel } from '@/components/SectionLabel/SectionLabel';
import styles from './home.module.css';

type BezierDef = [number, number, number, number];
const smooth: BezierDef = [0.16, 1, 0.3, 1];

// ── Variants ───────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.18 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: smooth },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: smooth, delay: i * 0.09 },
  }),
};

// ── Data ───────────────────────────────────────────────────────────
const diferenciais = [
  {
    Icon: Car,
    stat: '500+',
    label: 'Veículos Transformados',
    desc: 'Uma trajetória de excelência construída veículo a veículo ao longo de anos.',
  },
  {
    Icon: Award,
    stat: '15 anos',
    label: 'De Experiência',
    desc: 'Domínio técnico e artístico reconhecido no segmento premium do setor.',
  },
  {
    Icon: Shield,
    stat: '5 anos',
    label: 'De Garantia',
    desc: 'Segurança total em todos os serviços de pintura e envelopamento.',
  },
  {
    Icon: BadgeCheck,
    stat: '100%',
    label: 'Certificados',
    desc: 'Tintas e insumos homologados pelos principais fabricantes globais.',
  },
];

const portfolioPreviews = [
  {
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=75',
    category: 'Repintura Total',
    title: 'BMW Série 3 — Arctic Blue Metallic',
  },
  {
    image:
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=75',
    category: 'Envelopamento Premium',
    title: 'Ferrari 488 — Rosso Corsa Wrap',
  },
  {
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=75',
    category: 'Polimento Cristalizado',
    title: 'Porsche 911 — Piano Black Finish',
  },
  {
    image:
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=800&q=75',
    category: 'Customização',
    title: 'Range Rover — Satin Gold Edition',
  },
];

// ── Page ───────────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageOpacity = useTransform(heroScroll, [0, 0.65], [1, 0]);
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '25%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.15]);

  const mouseX = useMotionValue(0.22);
  const mouseY = useMotionValue(0.54);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const spotX = useTransform(springX, [0, 1], ['0%', '100%']);
  const spotY = useTransform(springY, [0, 1], ['0%', '100%']);
  const spotBg = useMotionTemplate`radial-gradient(ellipse 72% 58% at ${spotX} ${spotY}, rgba(0, 123, 255, 0.18) 0%, rgba(0, 123, 255, 0.04) 45%, transparent 72%)`;

  const difsRef = useRef<HTMLElement>(null);
  const difsInView = useInView(difsRef, { once: true, margin: '-80px' });

  const portfolioRef = useRef<HTMLElement>(null);
  const portfolioInView = useInView(portfolioRef, { once: true, margin: '-80px' });

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className={styles.hero}
        aria-label="Seção principal"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set((e.clientX - rect.left) / rect.width);
          mouseY.set((e.clientY - rect.top) / rect.height);
        }}
      >
        <motion.div
          className={styles.heroImageWrapper}
          style={{ opacity: heroImageOpacity, y: heroImageY }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className={styles.heroImage}
            loading="eager"
            style={{ scale: heroImageScale }}
          />
        </motion.div>
        <div className={styles.heroGradientOverlay} aria-hidden="true" />

        <motion.div
          className={styles.heroSpotlight}
          style={{ background: spotBg }}
          aria-hidden="true"
        />

        <div className={`container ${styles.heroContent}`}>
          <motion.div
            className={styles.heroInner}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Pintura & Customização Automotiva Premium</SectionLabel>
            </motion.div>

            <motion.h1 className={styles.heroHeadline} variants={itemVariants}>
              Transformamos
              <br />
              superfícies em <span className={styles.heroAccent}>obras</span>
              <br />
              <span className={styles.heroMuted}>de engenharia visual.</span>
            </motion.h1>

            <motion.p className={styles.heroSub} variants={itemVariants}>
              Repintura, envelopamento e customização automotiva de alto padrão. Experiência premium
              para veículos que merecem o melhor acabamento.
            </motion.p>

            <motion.div className={styles.heroCtas} variants={itemVariants}>
              <Link href="/contato">
                <Button variant="primary">Solicitar Orçamento</Button>
              </Link>
              <Link href="/portfolio" className={styles.ghostLink}>
                Ver Portfólio <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className={styles.heroScroll} aria-hidden="true">
          <motion.span
            className={styles.heroScrollLine}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, delay: 1.3, ease: 'easeOut' }}
          />
        </div>
      </section>

      {/* ── Diferenciais ─────────────────────────────────── */}
      <section className={styles.difs} ref={difsRef} aria-label="Nossos Diferenciais">
        <div className="container">
          <motion.div
            className={styles.difsHeader}
            variants={containerVariants}
            initial="hidden"
            animate={difsInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Nossos Diferenciais</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Por que escolher
              <br />a <span className={styles.titleAccent}>MAX COLOR</span>?
            </motion.h2>
          </motion.div>

          <div className={styles.difsGrid}>
            {diferenciais.map(({ Icon, stat, label, desc }, i) => (
              <motion.article
                key={label}
                className={styles.difCard}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={difsInView ? 'visible' : 'hidden'}
              >
                <div className={styles.difIcon} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <AnimatedCounter value={stat} inView={difsInView} className={styles.difStat} />
                <p className={styles.difLabel}>{label}</p>
                <p className={styles.difDesc}>{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio Preview ─────────────────────────────── */}
      <section className={styles.portfolio} ref={portfolioRef} aria-label="Prévia do Portfólio">
        <div className="container">
          <motion.div
            className={styles.portfolioHeader}
            variants={containerVariants}
            initial="hidden"
            animate={portfolioInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Portfólio</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Trabalhos Recentes
            </motion.h2>
            <motion.div className={styles.portfolioHeaderActions} variants={itemVariants}>
              <Link href="/portfolio" className={styles.ghostLink}>
                Ver todos os trabalhos <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>

          <div className={styles.portfolioGrid}>
            {portfolioPreviews.map(({ image, category, title }, i) => (
              <motion.div
                key={title}
                className={styles.portfolioCard}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={portfolioInView ? 'visible' : 'hidden'}
              >
                <Link
                  href="/portfolio"
                  className={styles.portfolioCardLink}
                  aria-label={`Ver ${title} no portfólio`}
                >
                  <div
                    className={styles.portfolioCardBg}
                    style={{
                      backgroundImage: `url(${image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className={styles.portfolioCardOverlay} aria-hidden="true" />
                  <div className={styles.portfolioCardMeta}>
                    <span className={styles.portfolioCardCategory}>{category}</span>
                    <span className={styles.portfolioCardTitle}>{title}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            className={styles.portfolioCta}
            variants={itemVariants}
            initial="hidden"
            animate={portfolioInView ? 'visible' : 'hidden'}
          >
            <Link href="/portfolio">
              <Button variant="ghost">Ver Portfólio Completo</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Floating CTA — mobile only ────────────────────── */}
      <div className={styles.floatingCta} aria-label="Ação rápida">
        <Link href="/contato">
          <Button variant="primary">Solicitar Orçamento</Button>
        </Link>
      </div>
    </>
  );
}
