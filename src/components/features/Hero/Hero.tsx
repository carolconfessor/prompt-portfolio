import { Section } from '../../layout/Section';
import { Container } from '../../layout/Container';
import { Typography } from '../../ui/Typography';
import { Button } from '../../ui/Button';
import styles from './Hero.module.css';

interface HeroProps {
  title?: string;
  subtitle?: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
}

export function Hero({
  title = 'Simple, bold.',
  subtitle = 'Create beautiful landing pages with ease. A modern approach to web design.',
  primaryAction = { label: 'Get Started', href: '#newsletter' },
  secondaryAction = { label: 'Learn More', href: '#features' },
}: HeroProps) {
  return (
    <Section>
      <Container>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <Typography variant="h1" align="center" className={styles.heroTitle}>
              {title}
            </Typography>
            <Typography
              variant="bodyLarge"
              color="muted"
              align="center"
              className={styles.heroSubtitle}
            >
              {subtitle}
            </Typography>
            <div className={styles.heroActions}>
              <Button as="a" href={primaryAction.href} size="large">
                {primaryAction.label}
              </Button>
              <Button as="a" href={secondaryAction.href} variant="outline" size="large">
                {secondaryAction.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
