'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, Car, Clock, Star, Users } from 'lucide-react';
import { SectionLabel } from '@/components/SectionLabel/SectionLabel';
import styles from './sobre.module.css';

type BezierDef = [number, number, number, number];
const smooth: BezierDef = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: smooth } },
};

// ── Data ─────────────────────────────────────────────────────────
const timeline = [
  {
    year: '2011',
    title: 'Fundação',
    desc: 'MAX COLOR nasce em uma pequena oficina em São Paulo com foco em repintura automotiva de precisão.',
  },
  {
    year: '2014',
    title: 'Certificação PPG',
    desc: 'Primeira certificação oficial como centro de aplicação PPG Refinish, elevando o padrão técnico.',
  },
  {
    year: '2017',
    title: 'Expansão',
    desc: 'Nova sede com cabine de pintura pressurizada e área de envelopamento climatizada de 800m².',
  },
  {
    year: '2020',
    title: 'Referência Premium',
    desc: 'Reconhecidos como referência para veículos de luxo: Porsche, Ferrari, Lamborghini e McLaren.',
  },
  {
    year: '2024',
    title: 'Inovação Digital',
    desc: 'Lançamento do sistema de renderização 3D prévia para projetos de customização exclusiva.',
  },
];

const team = [
  {
    name: 'Carlos Mendes',
    role: 'Fundador & Diretor Técnico',
    specialty: 'Repintura de alta performance',
  },
  { name: 'Ana Vieira', role: 'Head de Design', specialty: 'Customização & projetos exclusivos' },
  {
    name: 'Ricardo Tanaka',
    role: 'Especialista em Envelopamento',
    specialty: 'Certificação 3M & Avery',
  },
  {
    name: 'Juliana Costa',
    role: 'Gestora de Qualidade',
    specialty: 'Controle de processos & garantia',
  },
];

const certifications = [
  'PPG Refinish Certified',
  '3M Preferred Installer',
  'Avery Dennison Certified',
  'Gtechniq Accredited Detailer',
  'Standox Premium Partner',
  'Inozetek Authorized Applicator',
];

const testimonials = [
  {
    quote: 'Entregaram meu Porsche 911 em condições de concurso. A atenção aos detalhes é absurda.',
    author: 'Marcos R.',
    car: 'Porsche 911 GT3',
  },
  {
    quote: 'O melhor envelopamento que já vi. A equipe é extremamente profissional e pontual.',
    author: 'Patricia S.',
    car: 'Mercedes-AMG GT',
  },
  {
    quote: 'Projeto de customização impecável. A renderização 3D prévia me deu total confiança.',
    author: 'Diego M.',
    car: 'BMW M4 Competition',
  },
];

const counters = [
  { Icon: Car, value: '500+', label: 'Veículos Transformados' },
  { Icon: Clock, value: '15', label: 'Anos de Experiência' },
  { Icon: Users, value: '20+', label: 'Especialistas na Equipe' },
  { Icon: Star, value: '4.9', label: 'Avaliação Google' },
];

// ── Counter ──────────────────────────────────────────────────────
function CounterValue({ raw, inView }: { raw: string; inView: boolean }) {
  const suffix = raw.replace(/[\d.]/g, '');
  const target = parseFloat(raw);
  const isFloat = raw.includes('.');
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 50, damping: 14 });
  const display = useTransform(
    spring,
    (v) => (isFloat ? v.toFixed(1) : Math.round(v).toString()) + suffix
  );
  useEffect(() => {
    if (inView) mv.set(target);
  }, [inView, target, mv]);
  return <motion.strong className={styles.counterValue}>{display}</motion.strong>;
}

// ── Page ─────────────────────────────────────────────────────────
export default function SobrePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-60px' });

  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: '-40px' });

  const teamRef = useRef<HTMLDivElement>(null);
  const teamInView = useInView(teamRef, { once: true, margin: '-40px' });

  const certRef = useRef<HTMLDivElement>(null);
  const certInView = useInView(certRef, { once: true, margin: '-40px' });

  const testRef = useRef<HTMLDivElement>(null);
  const testInView = useInView(testRef, { once: true, margin: '-40px' });

  return (
    <>
      {/* ── Hero ──────────────────────────────────── */}
      <section className={styles.hero} aria-label="Sobre a MAX COLOR">
        <div className={styles.heroSpotlight} aria-hidden="true" />
        <div className="container">
          <motion.div
            ref={heroRef}
            className={styles.headerInner}
            variants={containerVariants}
            initial="hidden"
            animate={heroInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Sobre Nós</SectionLabel>
            </motion.div>
            <motion.h1 className={styles.title} variants={itemVariants}>
              Onde a <span className={styles.accent}>precisão</span>
              <br />
              encontra a arte
            </motion.h1>
            <motion.p className={styles.subtitle} variants={itemVariants}>
              Há mais de 15 anos transformando veículos com excelência técnica e paixão por
              acabamento perfeito. Conheça a história por trás da MAX COLOR.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Counters ──────────────────────────────── */}
      <section className={styles.countersSection}>
        <div className="container">
          <motion.div
            className={styles.countersGrid}
            variants={containerVariants}
            initial="hidden"
            animate={heroInView ? 'visible' : 'hidden'}
          >
            {counters.map(({ Icon, value, label }) => (
              <motion.div key={label} className={styles.counterCard} variants={itemVariants}>
                <div className={styles.counterIcon} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <CounterValue raw={value} inView={heroInView} />
                <span className={styles.counterLabel}>{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────── */}
      <section className={styles.timelineSection}>
        <div className="container">
          <motion.div
            ref={timelineRef}
            className={styles.sectionHeader}
            variants={containerVariants}
            initial="hidden"
            animate={timelineInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Nossa Trajetória</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Uma história de excelência
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.timeline}
            variants={containerVariants}
            initial="hidden"
            animate={timelineInView ? 'visible' : 'hidden'}
          >
            {timeline.map(({ year, title, desc }, i) => (
              <motion.div
                key={year}
                className={styles.timelineItem}
                variants={itemVariants}
                custom={i}
              >
                <div className={styles.timelineDot} aria-hidden="true" />
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{year}</span>
                  <h3 className={styles.timelineTitle}>{title}</h3>
                  <p className={styles.timelineDesc}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────── */}
      <section className={styles.teamSection}>
        <div className="container">
          <motion.div
            ref={teamRef}
            className={styles.sectionHeader}
            variants={containerVariants}
            initial="hidden"
            animate={teamInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Nossa Equipe</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Especialistas em cada detalhe
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.teamGrid}
            variants={containerVariants}
            initial="hidden"
            animate={teamInView ? 'visible' : 'hidden'}
          >
            {team.map(({ name, role, specialty }) => (
              <motion.article key={name} className={styles.teamCard} variants={itemVariants}>
                <div className={styles.teamAvatar}>
                  <Users size={28} />
                </div>
                <h3 className={styles.teamName}>{name}</h3>
                <span className={styles.teamRole}>{role}</span>
                <span className={styles.teamSpec}>{specialty}</span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Certifications ────────────────────────── */}
      <section className={styles.certSection}>
        <div className="container">
          <motion.div
            ref={certRef}
            className={styles.sectionHeader}
            variants={containerVariants}
            initial="hidden"
            animate={certInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Certificações & Parcerias</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Qualidade comprovada
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.certGrid}
            variants={containerVariants}
            initial="hidden"
            animate={certInView ? 'visible' : 'hidden'}
          >
            {certifications.map((cert) => (
              <motion.div key={cert} className={styles.certCard} variants={itemVariants}>
                <Award size={24} className={styles.certIcon} />
                <span className={styles.certName}>{cert}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────── */}
      <section className={styles.testSection}>
        <div className="container">
          <motion.div
            ref={testRef}
            className={styles.sectionHeader}
            variants={containerVariants}
            initial="hidden"
            animate={testInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Depoimentos</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              O que nossos clientes dizem
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.testGrid}
            variants={containerVariants}
            initial="hidden"
            animate={testInView ? 'visible' : 'hidden'}
          >
            {testimonials.map(({ quote, author, car }) => (
              <motion.blockquote key={author} className={styles.testCard} variants={itemVariants}>
                <p className={styles.testQuote}>&ldquo;{quote}&rdquo;</p>
                <footer className={styles.testFooter}>
                  <strong className={styles.testAuthor}>{author}</strong>
                  <span className={styles.testCar}>{car}</span>
                </footer>
              </motion.blockquote>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
