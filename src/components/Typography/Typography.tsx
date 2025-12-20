import type { HTMLAttributes, ElementType } from 'react';
import { classNames } from '../../utils';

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

const variantClasses: Record<TypographyVariant, string> = {
  h1: 'text-5xl md:text-6xl font-bold leading-tight tracking-tight',
  h2: 'text-4xl md:text-5xl font-bold leading-tight tracking-tight',
  h3: 'text-2xl md:text-3xl font-semibold leading-snug',
  h4: 'text-xl md:text-2xl font-semibold leading-snug',
  body: 'text-base leading-relaxed',
  bodyLarge: 'text-lg leading-relaxed',
  small: 'text-sm leading-normal',
  caption: 'text-xs font-medium uppercase tracking-wider',
};

const colorClasses: Record<TypographyColor, string> = {
  default: 'text-gray-900',
  muted: 'text-gray-600',
  primary: 'text-black',
  inverse: 'text-white',
};

const alignClasses: Record<TypographyAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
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
        'm-0',
        variantClasses[variant],
        colorClasses[color],
        alignClasses[align],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
