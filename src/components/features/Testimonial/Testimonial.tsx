import type { Testimonial as TestimonialType } from '../../../types';
import { Section } from '../../layout/Section';
import { Container } from '../../layout/Container';
import { Typography } from '../../ui/Typography';
import styles from './Testimonial.module.css';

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
        <div className={styles.testimonial}>
          <div className={styles.testimonialContent}>
            <Typography variant="h2" className={styles.testimonialQuote}>
              "{testimonial.quote}"
            </Typography>

            <div className={styles.testimonialAuthor}>
              <div className={styles.testimonialAvatar}>
                {getInitials(testimonial.author)}
              </div>
              <span className={styles.testimonialName}>{testimonial.author}</span>
              {testimonial.role && (
                <span className={styles.testimonialRole}>{testimonial.role}</span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
