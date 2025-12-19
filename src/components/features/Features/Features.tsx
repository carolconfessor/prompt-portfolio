import type { Feature } from '../../../types';
import { Section } from '../../layout/Section';
import { Container } from '../../layout/Container';
import { Typography } from '../../ui/Typography';
import { Card } from '../../ui/Card';
import { FeatureCard } from './FeatureCard';
import styles from './Features.module.css';

interface FeaturesProps {
  title?: string;
  subtitle?: string;
  features?: Feature[];
}

const defaultFeatures: Feature[] = [
  {
    id: '1',
    title: 'Feature title.',
    description: 'This is a feature description spanning a couple of lines.',
  },
  {
    id: '2',
    title: 'Feature title.',
    description: 'This is a feature description spanning a couple of lines.',
  },
  {
    id: '3',
    title: 'Feature title.',
    description: 'This is a feature description spanning a couple of lines.',
  },
];

export function Features({
  title = 'Features',
  subtitle = 'Everything you need to build amazing products',
  features = defaultFeatures,
}: FeaturesProps) {
  return (
    <Section background="alt" id="features">
      <Container>
        <div className={styles.features}>
          <div className={styles.featuresHeader}>
            <Typography variant="h2" className={styles.featuresTitle}>
              {title}
            </Typography>
            <Typography variant="body" color="muted">
              {subtitle}
            </Typography>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature) => (
              <Card key={feature.id} className={styles.featureCard}>
                <FeatureCard feature={feature} />
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
