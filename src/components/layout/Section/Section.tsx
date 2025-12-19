import type { HTMLAttributes } from 'react';
import { classNames } from '../../../utils';
import styles from './Section.module.css';

type SectionBackground = 'default' | 'alt' | 'dark';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: SectionBackground;
}

const backgroundClassMap: Record<SectionBackground, string> = {
  default: styles.backgroundDefault,
  alt: styles.backgroundAlt,
  dark: styles.backgroundDark,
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
        styles.section,
        backgroundClassMap[background],
        className
      )}
      {...rest}
    >
      {children}
    </section>
  );
}
