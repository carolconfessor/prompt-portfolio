import { useState } from 'react';
import { Section } from '../Section';
import { Container } from '../BaseContainer';
import { Typography } from '../../components/Typography';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useForm } from '../../hooks';
import { isValidEmail } from '../../utils';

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
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitted(true);
      },
    });

  return (
    <Section background="alt" id="newsletter">
      <Container>
        <div className="py-20">
          <div className="max-w-lg mx-auto text-center space-y-8">
            <div className="space-y-2">
              <Typography variant="h2">
                {title}
              </Typography>
              <Typography variant="body" color="muted">
                {subtitle}
              </Typography>
            </div>

            {isSubmitted ? (
              <div className="p-4 bg-green-50 rounded-lg text-green-700 font-medium">
                {successMessage}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  className="flex-1"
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
