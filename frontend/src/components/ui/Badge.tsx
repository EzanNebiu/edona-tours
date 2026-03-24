import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'hot' | 'default' | 'luxury';
}

export const Badge = ({ className, variant = 'default', children, ...props }: BadgeProps) => {
  const variants = {
    hot: 'bg-red-600 text-white',
    default: 'bg-[var(--color-gold)] text-white',
    luxury: 'bg-purple-600 text-white',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
