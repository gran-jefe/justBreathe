import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outlined';
  children: ReactNode;
  asChild?: boolean;
}

export default function Button({
  variant = 'filled',
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-300 text-center';

  const variantStyles = {
    filled: 'bg-brand-accent text-white hover:bg-brand-accent/90 active:scale-95',
    outlined: 'border-2 border-brand-accent text-brand-accent hover:bg-brand-accent/5 active:scale-95',
  };

  return (
    <button className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </button>
  );
}
