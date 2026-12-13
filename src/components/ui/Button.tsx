import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/format';

type Variant = 'primary' | 'outline' | 'ghost' | 'clay' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  children: ReactNode;
}

const classes = (variant: Variant = 'primary', size: Size = 'md', block = false, extra?: string) =>
  cn(
    'btn',
    `btn--${variant}`,
    size !== 'md' && `btn--${size}`,
    block && 'btn--block',
    extra,
  );

export const Button = ({ variant, size, block, className, children, type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={classes(variant, size, block, className)} {...rest}>
    {children}
  </button>
);

interface LinkButtonProps {
  to: string;
  variant?: Variant;
  size?: Size;
  block?: boolean;
  className?: string;
  children: ReactNode;
  state?: unknown;
}

export const LinkButton = ({ to, variant = 'primary', size = 'md', block, className, children, state }: LinkButtonProps) => (
  <Link to={to} state={state} className={classes(variant, size, block, className)}>
    {children}
  </Link>
);
