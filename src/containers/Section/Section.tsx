import type { HTMLAttributes } from 'react';
import { classNames } from '../../utils';

type SectionBackground = 'default' | 'alt' | 'dark';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: SectionBackground;
}

const backgroundClasses: Record<SectionBackground, string> = {
  default: 'bg-white',
  alt: 'bg-gray-50',
  dark: 'bg-gray-900',
};

export function Section({
  background = 'default',
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={classNames(
        'py-20',
        backgroundClasses[background],
        className
      )}
      {...rest}
    >
      {children}
    </section>
  );
}
