import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type InputProps = ComponentProps<'input'> & {
  label?: string;
  icon?: ReactNode;
  error?: string;
};

/** Campo de texto com rótulo opcional, ícone à esquerda e mensagem de erro abaixo. */
export function Input({ label, icon, error, className, id, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground [&_svg]:size-4">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-10 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none transition-colors',
            'placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40',
            'aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:opacity-60',
            icon && 'pl-9',
            className,
          )}
          {...props}
        />
      </div>
      {error && (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
