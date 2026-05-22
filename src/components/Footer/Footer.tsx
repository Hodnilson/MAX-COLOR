import Link from 'next/link';
import styles from './Footer.module.css';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logoLink} aria-label="MAX COLOR — página inicial">
            <span className={styles.logoMax}>MAX</span>
            <span className={styles.logoColor}>COLOR</span>
          </Link>
          <p className={styles.tagline}>Transformamos superfícies em obras de engenharia visual.</p>
        </div>

        <nav className={styles.navBlock} aria-label="Links do rodapé">
          <p className={styles.blockLabel}>Navegação</p>
          <ul role="list" className={styles.links}>
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.contactBlock}>
          <p className={styles.blockLabel}>Fale Conosco</p>
          <div className={styles.contactItems}>
            <a href="tel:+5511999999999" className={styles.contactItem}>
              +55 (11) 9 9999-9999
            </a>
            <a
              href="https://wa.me/5511999999999"
              className={styles.contactItem}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Business
            </a>
            <a href="mailto:contato@maxcolor.com.br" className={styles.contactItem}>
              contato@maxcolor.com.br
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span className={styles.copy}>© {year} MAX COLOR. Todos os direitos reservados.</span>
          <span className={styles.copy}>Pintura & Customização Automotiva Premium.</span>
        </div>
      </div>
    </footer>
  );
}
