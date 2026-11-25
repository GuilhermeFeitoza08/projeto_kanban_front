import type { ReactNode } from "react";
import { dataSource } from "@/services/config";

type AuthLayoutProps = { children: ReactNode };

/** Fundo e cartão centralizado das telas públicas (login e cadastro). */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 bg-slate-100 px-4 py-10">
      <div className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm duration-500 ease-out animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
        {children}
      </div>
      {/* Aviso pedido pelo professor quando os usuários estão em mock. */}
      {dataSource.users === "mock" && (
        <p className="text-xs text-muted-foreground">Dados simulados: salvos apenas neste navegador.</p>
      )}
    </main>
  );
}
