import type { HTMLAttributes, ElementType } from 'react';
import { classNames } from '../../../utils';
import styles from './Typography.module.css';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodyLarge' | 'small' | 'caption';
type TypographyColor = 'default' | 'muted' | 'primary' | 'inverse';
type TypographyAlign = 'left' | 'center' | 'right';

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  color?: TypographyColor;
  align?: TypographyAlign;
  as?: ElementType;
}

const defaultElementMap: Record<TypographyVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  bodyLarge: 'p',
  small: 'p',
  caption: 'span',
};

const colorClassMap: Record<TypographyColor, string> = {
  default: styles.colorDefault,
  muted: styles.colorMuted,
  primary: styles.colorPrimary,
  inverse: styles.colorInverse,
};

const alignClassMap: Record<TypographyAlign, string> = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight,
};

export function Typography({
  variant = 'body',
  color = 'default',
  align = 'left',
  as,
  className,
  children,
  ...rest
}: TypographyProps) {
  const Component = as || defaultElementMap[variant];

  return (
    <Component
      className={classNames(
        styles.typography,
        styles[variant],
        colorClassMap[color],
        alignClassMap[align],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
