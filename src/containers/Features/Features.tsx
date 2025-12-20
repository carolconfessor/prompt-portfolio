import type { Feature } from '../../types';
import { Section } from '../Section';
import { Container } from './../BaseContainer';
import { Typography } from '../../components/Typography';
import { Card } from '../../components/Card';
import { FeatureCard } from './FeatureCard';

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
        <div className="py-20">
          <div className="text-center mb-16 space-y-4">
            <Typography variant="h2">
              {title}
            </Typography>
            <Typography variant="body" color="muted">
              {subtitle}
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.id}>
                <FeatureCard feature={feature} />
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
