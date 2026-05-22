'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Droplets, Palette, Shield, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/Button/Button';
import { SectionLabel } from '@/components/SectionLabel/SectionLabel';
import { Tag } from '@/components/Tag/Tag';
import { Accordion, type AccordionItem } from '@/components/Accordion/Accordion';
import styles from './servicos.module.css';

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
const services = [
  {
    Icon: Palette,
    title: 'Repintura Total',
    description:
      'Restauração completa da pintura original ou mudança radical de cor. Utilizamos tintas PPG e Standox com sistema tintométrico computadorizado para match perfeito.',
    priceTag: 'A partir de R$ 4.500',
    gradient: 'linear-gradient(158deg, #050d1e 0%, #0c2152 55%, rgba(0,90,220,0.2) 100%)',
    features: [
      'Match computadorizado de cor',
      'Cabine de pintura pressurizada',
      'Garantia de 5 anos',
    ],
  },
  {
    Icon: Shield,
    title: 'Envelopamento Premium',
    description:
      'Proteção e transformação visual com películas de alta performance. Trabalhamos com 3M, Avery Dennison e Inozetek para resultados impecáveis.',
    priceTag: 'A partir de R$ 3.200',
    gradient: 'linear-gradient(148deg, #0a0f06 0%, #1a2810 55%, rgba(60,100,20,0.2) 100%)',
    features: ['Películas premium importadas', 'Remoção sem resíduo', 'Proteção UV 8 anos'],
  },
  {
    Icon: Sparkles,
    title: 'Polimento Cristalizado',
    description:
      'Correção de micro-riscos e oxidação com polimento em múltiplas etapas, seguido de coating cerâmico nanotecnológico para proteção duradoura.',
    priceTag: 'A partir de R$ 1.800',
    gradient: 'linear-gradient(132deg, #070707 0%, #131313 50%, #222222 100%)',
    features: ['Correção em 5 etapas', 'Coating cerâmico 9H+', 'Hidrofobicidade extrema'],
  },
  {
    Icon: Droplets,
    title: 'Customização Exclusiva',
    description:
      'Projetos sob medida: chrome delete, detalhes hand-painted, two-tone, efeitos especiais e muito mais. Cada projeto é único.',
    priceTag: 'Sob consulta',
    gradient: 'linear-gradient(142deg, #0e0b04 0%, #231804 60%, rgba(170,120,8,0.22) 100%)',
    features: ['Projeto exclusivo', 'Renderização 3D prévia', 'Execução artesanal'],
  },
];

const packages = [
  {
    name: 'Essencial',
    price: 'R$ 1.800',
    period: '/serviço',
    features: ['Polimento corretivo', 'Lavagem técnica', 'Selante sintético', 'Garantia 6 meses'],
    highlighted: false,
  },
  {
    name: 'Premium',
    price: 'R$ 4.500',
    period: '/serviço',
    features: [
      'Tudo do Essencial',
      'Repintura ou envelopamento',
      'Coating cerâmico 9H',
      'Higienização interna',
      'Garantia 3 anos',
    ],
    highlighted: true,
  },
  {
    name: 'Exclusivo',
    price: 'Sob consulta',
    period: '',
    features: [
      'Tudo do Premium',
      'Projeto de customização',
      'Renderização 3D prévia',
      'Atendimento dedicado',
      'Garantia 5 anos',
    ],
    highlighted: false,
  },
];

const faqItems: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Quanto tempo leva uma repintura completa?',
    answer:
      'Uma repintura completa geralmente leva de 7 a 15 dias úteis, dependendo da extensão do serviço, preparação necessária e condições da superfície original. Projetos de customização podem levar até 30 dias.',
  },
  {
    id: 'faq-2',
    question: 'Vocês trabalham com todas as marcas de veículos?',
    answer:
      'Sim. Atendemos todas as marcas e modelos, desde veículos nacionais até importados de alto luxo. Nossa equipe possui treinamento específico para marcas como Porsche, Ferrari, Lamborghini, BMW e Mercedes-Benz.',
  },
  {
    id: 'faq-3',
    question: 'O envelopamento danifica a pintura original?',
    answer:
      'Não. Quando aplicado e removido corretamente por profissionais certificados, o envelopamento não causa nenhum dano à pintura original. Na verdade, ele atua como uma camada de proteção adicional.',
  },
  {
    id: 'faq-4',
    question: 'Qual a diferença entre polimento e cristalização?',
    answer:
      'O polimento é o processo mecânico de correção de imperfeições na pintura. A cristalização (ou coating cerâmico) é uma camada protetora nanotecnológica aplicada após o polimento, que oferece proteção duradoura contra riscos, UV e contaminantes.',
  },
  {
    id: 'faq-5',
    question: 'Vocês oferecem garantia nos serviços?',
    answer:
      'Sim. Todos os nossos serviços possuem garantia. Repintura: 5 anos. Envelopamento: até 8 anos (conforme fabricante da película). Polimento + Coating: 1 a 3 anos dependendo do produto aplicado.',
  },
];

// ── Page ─────────────────────────────────────────────────────────
export default function ServicosPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-60px' });

  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: '-40px' });

  const pkgRef = useRef<HTMLDivElement>(null);
  const pkgInView = useInView(pkgRef, { once: true, margin: '-40px' });

  const faqRef = useRef<HTMLDivElement>(null);
  const faqInView = useInView(faqRef, { once: true, margin: '-40px' });

  return (
    <>
      {/* ── Hero ──────────────────────────────────── */}
      <section className={styles.hero} aria-label="Serviços">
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
              <SectionLabel>Nossos Serviços</SectionLabel>
            </motion.div>
            <motion.h1 className={styles.title} variants={itemVariants}>
              Soluções <span className={styles.accent}>Premium</span> para
              <br />
              seu veículo
            </motion.h1>
            <motion.p className={styles.subtitle} variants={itemVariants}>
              Do polimento à customização completa, oferecemos um ecossistema de serviços
              automotivos de alto padrão com materiais certificados e garantia real.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Service Cards ──────────────────────────── */}
      <section className={styles.cardsSection}>
        <div className="container">
          <motion.div
            ref={cardsRef}
            className={styles.cardsGrid}
            variants={containerVariants}
            initial="hidden"
            animate={cardsInView ? 'visible' : 'hidden'}
          >
            {services.map(({ Icon, title, description, priceTag, gradient, features }) => (
              <motion.article key={title} className={styles.serviceCard} variants={itemVariants}>
                <div className={styles.serviceCardImage} style={{ background: gradient }}>
                  <div className={styles.serviceCardGradient} aria-hidden="true" />
                </div>
                <div className={styles.serviceCardBody}>
                  <div className={styles.serviceCardIcon}>
                    <Icon size={20} />
                  </div>
                  <Tag label={priceTag} />
                  <h2 className={styles.serviceCardTitle}>{title}</h2>
                  <p className={styles.serviceCardDesc}>{description}</p>
                  <ul className={styles.featureList}>
                    {features.map((f) => (
                      <li key={f} className={styles.featureItem}>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.serviceCardActions}>
                    <Link href="/contato">
                      <Button variant="primary">Orçamento</Button>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Packages Comparison ────────────────────── */}
      <section className={styles.packagesSection}>
        <div className="container">
          <motion.div
            ref={pkgRef}
            className={styles.pkgHeader}
            variants={containerVariants}
            initial="hidden"
            animate={pkgInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Pacotes</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Escolha o plano ideal
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.pkgGrid}
            variants={containerVariants}
            initial="hidden"
            animate={pkgInView ? 'visible' : 'hidden'}
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                className={[styles.pkgCard, pkg.highlighted && styles.pkgHighlighted]
                  .filter(Boolean)
                  .join(' ')}
                variants={itemVariants}
              >
                {pkg.highlighted && <span className={styles.pkgBadge}>Mais Popular</span>}
                <span className={styles.pkgName}>{pkg.name}</span>
                <div className={styles.pkgPrice}>
                  <strong>{pkg.price}</strong>
                  {pkg.period && <span>{pkg.period}</span>}
                </div>
                <ul className={styles.pkgFeatures}>
                  {pkg.features.map((f) => (
                    <li key={f} className={styles.pkgFeature}>
                      <ChevronRight size={14} className={styles.pkgCheck} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contato" className={styles.pkgCta}>
                  <Button variant={pkg.highlighted ? 'primary' : 'ghost'}>
                    Solicitar Orçamento
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────── */}
      <section className={styles.faqSection}>
        <div className="container">
          <motion.div
            ref={faqRef}
            className={styles.faqHeader}
            variants={containerVariants}
            initial="hidden"
            animate={faqInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel>Perguntas Frequentes</SectionLabel>
            </motion.div>
            <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
              Tire suas dúvidas
            </motion.h2>
          </motion.div>

          <motion.div
            className={styles.faqContent}
            variants={itemVariants}
            initial="hidden"
            animate={faqInView ? 'visible' : 'hidden'}
          >
            <Accordion items={faqItems} />
          </motion.div>
        </div>
      </section>
    </>
  );
}
