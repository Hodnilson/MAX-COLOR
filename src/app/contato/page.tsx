'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SectionLabel } from '@/components/SectionLabel/SectionLabel';
import { ContactForm } from '@/components/ContactForm/ContactForm';
import { Button } from '@/components/Button/Button';
import styles from './contato.module.css';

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
const contactInfo = [
  {
    Icon: Phone,
    title: 'Telefone',
    value: '(11) 99999-9999',
    href: 'tel:+5511999999999',
  },
  {
    Icon: Mail,
    title: 'E-mail',
    value: 'contato@maxcolor.com.br',
    href: 'mailto:contato@maxcolor.com.br',
  },
  {
    Icon: MapPin,
    title: 'Endereço',
    value: 'Av. Europa, 1500 — São Paulo, SP',
    href: 'https://maps.google.com',
  },
];

const businessHours = [
  { day: 'Segunda a Sexta', hours: '08:00 — 18:00' },
  { day: 'Sábado', hours: '09:00 — 14:00' },
  { day: 'Domingo', hours: 'Fechado' },
];

function getIsOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  if (day === 0) return false;
  if (day === 6) return hour >= 9 && hour < 14;
  return hour >= 8 && hour < 18;
}

// ── Page ─────────────────────────────────────────────────────────
export default function ContatoPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-60px' });

  const formRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: '-40px' });

  const isOpen = getIsOpen();

  return (
    <>
      {/* ── Hero ──────────────────────────────────── */}
      <section className={styles.hero} aria-label="Contato">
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
              <SectionLabel>Fale Conosco</SectionLabel>
            </motion.div>
            <motion.h1 className={styles.title} variants={itemVariants}>
              Vamos transformar
              <br />
              seu <span className={styles.accent}>veículo</span>
            </motion.h1>
            <motion.p className={styles.subtitle} variants={itemVariants}>
              Entre em contato para um orçamento personalizado. Nossa equipe responde em até 2 horas
              úteis.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Section ───────────────────────── */}
      <section className={styles.contactSection}>
        <div className="container">
          <motion.div
            ref={formRef}
            className={styles.contactGrid}
            variants={containerVariants}
            initial="hidden"
            animate={formInView ? 'visible' : 'hidden'}
          >
            {/* Left — Form */}
            <motion.div className={styles.formColumn} variants={itemVariants}>
              <h2 className={styles.formTitle}>Solicitar Orçamento</h2>
              <ContactForm />
            </motion.div>

            {/* Right — Info */}
            <motion.aside className={styles.infoColumn} variants={itemVariants}>
              {/* Contact Info */}
              <div className={styles.infoBlock}>
                <h3 className={styles.infoTitle}>Informações de Contato</h3>
                <div className={styles.infoList}>
                  {contactInfo.map(({ Icon, title, value, href }) => (
                    <a
                      key={title}
                      href={href}
                      className={styles.infoItem}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className={styles.infoIcon} aria-hidden="true">
                        <Icon size={18} />
                      </div>
                      <div>
                        <span className={styles.infoLabel}>{title}</span>
                        <span className={styles.infoValue}>{value}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div className={styles.infoBlock}>
                <div className={styles.hoursHeader}>
                  <h3 className={styles.infoTitle}>Horário de Funcionamento</h3>
                  <span className={isOpen ? styles.statusOpen : styles.statusClosed}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    {isOpen ? 'Aberto agora' : 'Fechado'}
                  </span>
                </div>
                <div className={styles.hoursList}>
                  {businessHours.map(({ day, hours }) => (
                    <div key={day} className={styles.hoursRow}>
                      <span className={styles.hoursDay}>{day}</span>
                      <span className={styles.hoursTime}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className={styles.whatsappBlock}>
                <MessageCircle size={20} className={styles.whatsappIcon} />
                <div>
                  <span className={styles.whatsappLabel}>Prefere WhatsApp?</span>
                  <p className={styles.whatsappDesc}>Converse diretamente com nossa equipe.</p>
                </div>
                <a
                  href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20meu%20ve%C3%ADculo."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappCta}
                >
                  <Button variant="primary">Abrir WhatsApp</Button>
                </a>
              </div>

              {/* Map */}
              <div className={styles.mapBlock}>
                <Clock size={16} className={styles.mapIcon} />
                <span className={styles.mapText}>
                  Av. Europa, 1500 — Jardim Europa, São Paulo, SP
                </span>
              </div>
            </motion.aside>
          </motion.div>
        </div>
      </section>
    </>
  );
}
