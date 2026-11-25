import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Lock, User as UserIcon } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { useAuth } from "@/hooks/useAuth";
import { isAppError } from "@/types/appError";
import {
  compactErrors,
  validateEmail,
  validatePassword,
} from "@/lib/validation";

type LoginErrors = Partial<Record<"email" | "password", string>>;

export function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors = compactErrors({
      email: validateEmail(email),
      password: validatePassword(password),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      // Login simulado: a senha só tem o formato validado.
      // Depois do sucesso, o PublicOnlyRoute redireciona para o dashboard.
      await login(email);
    } catch (error) {
      setFormError(
        isAppError(error) ? error.message : "Não foi possível entrar.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <div className="mb-6 flex flex-col items-center text-center">
        <Logo className="mb-4" />
        <h1 className="text-2xl font-bold">IF Project</h1>
        <p className="text-muted-foreground">Gerenciador de Projetos</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        {formError && <Alert>{formError}</Alert>}
        <Input
          type="email"
          placeholder="E-mail"
          aria-label="E-mail"
          autoComplete="email"
          icon={<UserIcon />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Input
          type="password"
          placeholder="Senha"
          aria-label="Senha"
          autoComplete="current-password"
          icon={<Lock />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button
          type="submit"
          className="mt-1 h-10 w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Entrando..." : "Entrar"}
        </Button>
      </form>

      <div className="mt-5 flex flex-col items-center gap-1 text-sm">
        <p className="text-muted-foreground">
          Não tem uma conta?{" "}
          <Link
            to="/cadastro"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Cadastre-se
          </Link>
        </p>
        <span
          className="cursor-not-allowed text-muted-foreground/70 underline"
          title="Indisponível: a API não tem esse recurso"
          aria-disabled="true"
        >
          Esqueceu a senha?
        </span>
      </div>
    </AuthLayout>
  );
}
