import type { HTMLAttributes } from 'react';
import { classNames } from '../../../utils';
import styles from './Card.module.css';

type CardVariant = 'flat' | 'elevated';
type CardPadding = 'small' | 'medium' | 'large';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

const paddingMap: Record<CardPadding, string> = {
  small: styles.paddingSmall,
  medium: styles.paddingMedium,
  large: styles.paddingLarge,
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
        styles.card,
        styles[variant],
        paddingMap[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
