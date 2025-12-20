import { Section } from '../Section';
import { Container } from '../BaseContainer';
import { Typography } from '../../components/Typography';
import { Button } from '../../components/Button';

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
        <div className="min-h-[60vh] flex items-center justify-center text-center py-20">
          <div className="max-w-3xl space-y-10">
            <Typography variant="h1" align="center">
              {title}
            </Typography>
            <Typography
              variant="bodyLarge"
              color="muted"
              align="center"
            >
              {subtitle}
            </Typography>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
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
