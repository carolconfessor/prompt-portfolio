import type { InputHTMLAttributes } from 'react';
import { classNames } from '../../utils';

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
    <div className={classNames('flex flex-col gap-1.5', fullWidth && 'w-full')}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-900">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={classNames(
          'px-4 py-3 text-base border rounded-lg bg-white text-gray-900 transition-all duration-200',
          'focus:outline-none focus:ring-3 focus:ring-black/10',
          error ? 'border-red-600 focus:ring-red-600/10' : 'border-gray-300 focus:border-black',
          fullWidth && 'w-full',
          className
        )}
        {...rest}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
