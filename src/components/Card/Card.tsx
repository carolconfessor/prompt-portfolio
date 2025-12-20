import type { HTMLAttributes } from 'react';
import { classNames } from '../../utils';

type CardVariant = 'flat' | 'elevated';
type CardPadding = 'small' | 'medium' | 'large';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

const variantClasses: Record<CardVariant, string> = {
  flat: 'border border-gray-200',
  elevated: 'shadow-sm hover:shadow-md hover:-translate-y-0.5',
};

const paddingClasses: Record<CardPadding, string> = {
  small: 'p-4',
  medium: 'p-6',
  large: 'p-8',
};

export function Card({
  variant = 'elevated',
  padding = 'medium',
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={classNames(
        'bg-white rounded-xl transition-all duration-200',
        variantClasses[variant],
        paddingClasses[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
