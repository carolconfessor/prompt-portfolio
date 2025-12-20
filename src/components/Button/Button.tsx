import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import type { ButtonVariant, ButtonSize } from '../../types';
import { classNames } from '../../utils';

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

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-black text-white hover:bg-gray-800',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
  outline: 'bg-transparent border-2 border-black text-black hover:bg-black hover:text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  small: 'px-4 py-2 text-sm',
  medium: 'px-6 py-3 text-base',
  large: 'px-8 py-4 text-lg',
};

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
    'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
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
