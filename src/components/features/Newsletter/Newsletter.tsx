import { useState } from 'react';
import { Section } from '../../layout/Section';
import { Container } from '../../layout/Container';
import { Typography } from '../../ui/Typography';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { useForm } from '../../../hooks';
import { isValidEmail } from '../../../utils';
import styles from './Newsletter.module.css';

interface NewsletterFormValues {
  email: string;
}

interface NewsletterProps {
  title?: string;
  subtitle?: string;
  successMessage?: string;
}

export function Newsletter({
  title = 'Newsletter',
  subtitle = 'Sign up',
  successMessage = 'Thank you for subscribing!',
}: NewsletterProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { values, errors, isSubmitting, handleChange, handleSubmit } =
    useForm<NewsletterFormValues>({
      initialValues: { email: '' },
      validate: (values) => {
        const errors: Partial<Record<keyof NewsletterFormValues, string>> = {};
        if (!values.email) {
          errors.email = 'Email is required';
        } else if (!isValidEmail(values.email)) {
          errors.email = 'Please enter a valid email';
        }
        return errors;
      },
      onSubmit: async () => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitted(true);
      },
    });

  return (
    <Section background="alt" id="newsletter">
      <Container>
        <div className={styles.newsletter}>
          <div className={styles.newsletterContent}>
            <Typography variant="h2" className={styles.newsletterTitle}>
              {title}
            </Typography>
            <Typography variant="body" color="muted" className={styles.newsletterSubtitle}>
              {subtitle}
            </Typography>

            {isSubmitted ? (
              <div className={styles.newsletterSuccess}>{successMessage}</div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.newsletterForm}>
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  className={styles.newsletterInput}
                  aria-label="Email address"
                />
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
