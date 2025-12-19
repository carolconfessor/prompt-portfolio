import { useState } from 'react';
import type { NavLink } from '../../../types';
import { Container } from '../Container';
import styles from './Header.module.css';

interface HeaderProps {
  logo?: string;
  navLinks?: NavLink[];
}

const defaultNavLinks: NavLink[] = [
  { id: '1', label: 'Features', href: '#features' },
  { id: '2', label: 'Testimonials', href: '#testimonials' },
  { id: '3', label: 'Newsletter', href: '#newsletter' },
];

export function Header({ logo = 'Landing Page.', navLinks = defaultNavLinks }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.headerContent}>
          <a href="/" className={styles.logo}>
            {logo}
          </a>

          <nav className={styles.nav}>
            {navLinks.map((link) => (
              <a key={link.id} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className={styles.mobileMenuButton}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className={styles.mobileMenuIcon} />
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className={styles.mobileNav}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
