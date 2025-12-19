import type { FooterLinkGroup } from '../../../types';
import { Container } from '../Container';
import styles from './Footer.module.css';

interface FooterProps {
  linkGroups?: FooterLinkGroup[];
  copyright?: string;
}

const defaultLinkGroups: FooterLinkGroup[] = [
  {
    id: '1',
    title: 'Subtitle',
    links: [
      { id: '1-1', label: 'Link', href: '#' },
      { id: '1-2', label: 'Link', href: '#' },
      { id: '1-3', label: 'Link', href: '#' },
    ],
  },
  {
    id: '2',
    title: 'Subtitle',
    links: [
      { id: '2-1', label: 'Link', href: '#' },
      { id: '2-2', label: 'Link', href: '#' },
      { id: '2-3', label: 'Link', href: '#' },
    ],
  },
  {
    id: '3',
    title: 'Subtitle',
    links: [
      { id: '3-1', label: 'Link', href: '#' },
      { id: '3-2', label: 'Link', href: '#' },
      { id: '3-3', label: 'Link', href: '#' },
    ],
  },
];

export function Footer({
  linkGroups = defaultLinkGroups,
  copyright = 'All rights reserved.',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerContent}>
          {linkGroups.map((group) => (
            <div key={group.id} className={styles.footerGroup}>
              <span className={styles.footerGroupTitle}>{group.title}</span>
              {group.links.map((link) => (
                <a key={link.id} href={link.href} className={styles.footerLink}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            {currentYear} {copyright}
          </p>
        </div>
      </Container>
    </footer>
  );
}
