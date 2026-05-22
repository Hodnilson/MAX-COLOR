'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '../Button/Button';
import styles from './GlassNavbar.module.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export function GlassNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className={[styles.navbar, scrolled && styles.scrolled].filter(Boolean).join(' ')}>
      <nav className={styles.inner} aria-label="Navegação principal">
        <Link href="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
          <span className={styles.logoMax}>MAX</span>
          <span className={styles.logoColor}>COLOR</span>
        </Link>

        <ul className={styles.links} role="list">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={[styles.link, pathname === href && styles.linkActive]
                  .filter(Boolean)
                  .join(' ')}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.ctaDesktop}>
          <Link href="/contato">
            <Button variant="primary">Solicitar Orçamento</Button>
          </Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Scroll progress bar */}
      <motion.div
        className={styles.progressBar}
        style={{ scaleX, transformOrigin: '0%' }}
        aria-hidden="true"
      />

      {mobileOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <ul className={styles.mobileLinks} role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={[styles.mobileLink, pathname === href && styles.mobileLinkActive]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.mobileCta}>
            <Link href="/contato" onClick={() => setMobileOpen(false)}>
              <Button variant="primary">Solicitar Orçamento</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
