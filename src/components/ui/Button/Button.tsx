import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import type { ButtonVariant, ButtonSize } from '../../../types';
import { classNames } from '../../../utils';
import styles from './Button.module.css';

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const buttonClassName = classNames(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className
  );

  if (props.as === 'a') {
    const { as: _, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { as?: 'a' };
    return (
      <a className={buttonClassName} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _, ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
  return (
    <button className={buttonClassName} {...buttonProps}>
      {children}
    </button>
  );
}
