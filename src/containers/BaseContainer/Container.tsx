import type { HTMLAttributes } from 'react';
import { classNames } from '../../utils';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'section' | 'article' | 'main';
}

export function Container({
  as: Component = 'div',
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component 
      className={classNames('w-full max-w-7xl mx-auto px-6', className)} 
      {...rest}
    >
      {children}
    </Component>
  );
}
