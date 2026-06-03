interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'active' | 'success' | 'warning' | 'danger' | 'purple';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-bg-tertiary text-text-secondary',
    active: 'bg-accent-green-dark text-white',
    success: 'bg-accent-green/20 text-accent-green',
    warning: 'bg-accent-orange/20 text-accent-orange',
    danger: 'bg-accent-red/20 text-accent-red',
    purple: 'bg-accent-purple/20 text-accent-purple',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
