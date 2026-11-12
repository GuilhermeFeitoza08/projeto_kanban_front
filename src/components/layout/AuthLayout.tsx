import type { ReactNode } from 'react';

type AuthLayoutProps = { children: ReactNode };

/** Fundo e cartão centralizado das telas públicas (login e cadastro). */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 bg-slate-100 px-4 py-10">
      {/* Entrada leve: o cartão surge subindo 16px com fade (classes do tw-animate-css).
          motion-reduce desliga a animação para quem pediu menos movimento no sistema. */}
      <div className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm duration-500 ease-out animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
        {children}
      </div>
      {/* Aviso pedido pelo professor nas telas que usam mock (ver services/config.ts). */}
      <p className="text-xs text-muted-foreground delay-200 duration-700 animate-in fade-in fill-mode-backwards motion-reduce:animate-none">
        Dados simulados: cadastro salvo apenas neste navegador.
      </p>
    </main>
  );
}
