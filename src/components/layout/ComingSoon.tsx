import { Construction } from 'lucide-react';

type ComingSoonProps = { sprint: number; description: string };

/** Aviso usado nas páginas que ainda não foram implementadas. */
export function ComingSoon({ sprint, description }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
      <Construction className="size-8 text-muted-foreground" aria-hidden="true" />
      <p className="font-medium">Disponível na Sprint {sprint}</p>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
