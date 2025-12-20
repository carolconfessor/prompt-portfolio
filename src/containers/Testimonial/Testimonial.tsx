import type { Testimonial as TestimonialType } from '../../types';
import { Section } from '../Section';
import { Container } from '../BaseContainer';
import { Typography } from '../../components/Typography';

interface TestimonialProps {
  testimonial?: TestimonialType;
}

const defaultTestimonial: TestimonialType = {
  id: '1',
  author: 'Author',
  role: 'Position, Company',
  quote: 'Framer is one of the best web builders I have ever tried. It\'s like magic.',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function Testimonial({ testimonial = defaultTestimonial }: TestimonialProps) {
  return (
    <Section id="testimonials">
      <Container>
        <div className="py-20 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <Typography variant="h2" className="italic">
              "{testimonial.quote}"
            </Typography>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                {getInitials(testimonial.author)}
              </div>
              <span className="font-semibold">{testimonial.author}</span>
              {testimonial.role && (
                <span className="text-sm text-gray-600">{testimonial.role}</span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
