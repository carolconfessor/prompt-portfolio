import type { Feature } from '../../types';
import { Typography } from '../../components/Typography';

interface FeatureCardProps {
  feature: Feature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="space-y-3">
      <Typography variant="h3">
        {feature.title}
      </Typography>
      <Typography variant="body" color="muted">
        {feature.description}
      </Typography>
    </div>
  );
}
