import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Lock, Mail, User as UserIcon } from 'lucide-react';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/Input';
import { Logo } from '@/components/ui/Logo';
import { useAuth } from '@/hooks/useAuth';
import { isAppError } from '@/types/appError';
import {
  compactErrors,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateUsername,
} from '@/lib/validation';

type RegisterField = 'username' | 'email' | 'password' | 'confirmPassword';
type RegisterForm = Record<RegisterField, string>;
type RegisterErrors = Partial<Record<RegisterField, string>>;

const EMPTY_FORM: RegisterForm = { username: '', email: '', password: '', confirmPassword: '' };

function validate(form: RegisterForm): RegisterErrors {
  return compactErrors({
    username: validateUsername(form.username),
    email: validateEmail(form.email),
    password: validatePassword(form.password),
    confirmPassword: validatePasswordConfirmation(form.password, form.confirmPassword),
  });
}

export function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState<RegisterForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: RegisterField, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      // A confirmação de senha é só do formulário; a API recebe username, email e password.
      await register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      // Sucesso: o usuário fica logado e o PublicOnlyRoute leva ao dashboard.
    } catch (error) {
      if (isAppError(error)) {
        setFormError(error.message);
        if (error.fieldErrors) setErrors(error.fieldErrors);
      } else {
        setFormError('Não foi possível concluir o cadastro.');
      }
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <div className="mb-6 flex flex-col items-center text-center">
        <Logo className="mb-4" />
        <h1 className="text-2xl font-bold">Criar conta</h1>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        {formError && <Alert>{formError}</Alert>}
        <Input
          placeholder="Nome de usuário"
          aria-label="Nome de usuário"
          autoComplete="username"
          icon={<UserIcon />}
          value={form.username}
          onChange={(e) => updateField('username', e.target.value)}
          error={errors.username}
        />
        <Input
          type="email"
          placeholder="E-mail"
          aria-label="E-mail"
          autoComplete="email"
          icon={<Mail />}
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          error={errors.email}
        />
        <Input
          type="password"
          placeholder="Senha"
          aria-label="Senha"
          autoComplete="new-password"
          icon={<Lock />}
          value={form.password}
          onChange={(e) => updateField('password', e.target.value)}
          error={errors.password}
        />
        <Input
          type="password"
          placeholder="Confirmar senha"
          aria-label="Confirmar senha"
          autoComplete="new-password"
          icon={<Lock />}
          value={form.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
          error={errors.confirmPassword}
        />
        <Button type="submit" className="mt-1 h-10 w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Já tem uma conta?{' '}
        <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
