import type { Feature } from '../../../types';
import { Typography } from '../../ui/Typography';
import styles from './Features.module.css';

interface FeatureCardProps {
  feature: Feature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div>
      <Typography variant="h3" className={styles.featureTitle}>
        {feature.title}
      </Typography>
      <Typography variant="body" color="muted">
        {feature.description}
      </Typography>
    </div>
  );
}
