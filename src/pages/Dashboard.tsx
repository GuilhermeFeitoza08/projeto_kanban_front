import { ComingSoon } from '@/components/layout/ComingSoon';
import { useAuth } from '@/hooks/useAuth';

export function Dashboard() {
  const { user } = useAuth();

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Bem-vindo, {user?.username}!</h1>
      <ComingSoon sprint={2} description="Aqui ficará o resumo dos seus projetos, com busca e o botão “Novo Projeto”." />
    </section>
  );
}
