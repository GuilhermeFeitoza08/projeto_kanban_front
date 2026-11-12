import { ComingSoon } from '@/components/layout/ComingSoon';

export function Profile() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Meu Perfil</h1>
      <ComingSoon sprint={2} description="Ver e editar nome de usuário e e-mail, e alterar a senha." />
    </section>
  );
}
