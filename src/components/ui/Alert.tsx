import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type AlertProps = {
  variant?: 'error' | 'info';
  children: ReactNode;
  className?: string;
};

export function Alert({ variant = 'error', children, className }: AlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-lg border px-3 py-2 text-sm',
        variant === 'error' && 'border-destructive/30 bg-destructive/10 text-destructive',
        variant === 'info' && 'border-blue-200 bg-blue-50 text-blue-800',
        className,
      )}
    >
      {children}
    </div>
  );
}
