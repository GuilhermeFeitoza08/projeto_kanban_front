import { cn } from '@/lib/utils';

type LogoProps = { className?: string };

/** Marcador de logo do protótipo (telas 1 e 2). */
export function Logo({ className }: LogoProps) {
  return (
    <div
      className={cn(
        'flex size-20 items-center justify-center rounded-2xl bg-slate-200 text-lg font-bold tracking-wide text-slate-600',
        className,
      )}
      aria-hidden="true"
    >
      LOGO
    </div>
  );
}
