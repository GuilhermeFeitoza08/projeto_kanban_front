import { ComingSoon } from '@/components/layout/ComingSoon';

export function Projects() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Projetos</h1>
      <ComingSoon sprint={2} description="Criar, editar, arquivar e restaurar projetos." />
    </section>
  );
}
