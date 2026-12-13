import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/format';

interface FieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export const Field = ({ label, htmlFor, error, hint, children, className }: FieldProps) => (
  <div className={cn('field', className)}>
    <label className="field__label" htmlFor={htmlFor}>{label}</label>
    {children}
    {hint && !error && <span className="field__hint">{hint}</span>}
    {error && <span className="field__error" role="alert">{error}</span>}
  </div>
);

export const Input = ({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn('input', className)} {...rest} />
);

export const Select = ({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn('select', className)} {...rest}>{children}</select>
);

export const Textarea = ({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className={cn('textarea', className)} {...rest} />
);

export const CheckField = ({ label, ...rest }: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className="check">
    <input type="checkbox" {...rest} />
    <span>{label}</span>
  </label>
);
