import type { InputHTMLAttributes } from 'react';
import { classNames } from '../../../utils';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export function Input({
  label,
  error,
  fullWidth = false,
  className,
  id,
  ...rest
}: InputProps) {
  const inputId = id || rest.name;

  return (
    <div className={classNames(styles.inputWrapper, fullWidth && styles.fullWidth)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={classNames(
          styles.input,
          error && styles.hasError,
          fullWidth && styles.fullWidth,
          className
        )}
        {...rest}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
}
