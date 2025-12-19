import type { HTMLAttributes } from 'react';
import { classNames } from '../../../utils';
import styles from './Container.module.css';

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
    <Component className={classNames(styles.container, className)} {...rest}>
      {children}
    </Component>
  );
}
