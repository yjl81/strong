import { ReactNode, ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-accent-green text-text-inverse hover:brightness-110',
    secondary: 'bg-bg-tertiary text-text-primary border border-border-subtle hover:bg-bg-elevated',
    ghost: 'bg-transparent text-accent-green hover:bg-accent-green/10',
    danger: 'bg-accent-red text-white hover:brightness-110',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-12 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-radius-md font-medium
        transition-all duration-150 active:scale-[0.97]
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 size={16} className="mr-2 animate-spin" />}
      {children}
    </button>
  );
}
