import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { usersService } from '@/services/usersService';
import {
  findRegisteredUserByEmail,
  getSessionUser,
  saveRegisteredUser,
  setSessionUser,
} from '@/services/session';
import type { AppError } from '@/types/appError';
import type { RegisterInput, User } from '@/types/user';
import { AuthContext, type AuthContextValue } from './authContextValue';

type AuthProviderProps = { children: ReactNode };

export function AuthProvider({ children }: AuthProviderProps) {
  // Lê a sessão salva já na primeira renderização: recarregar a página mantém o login.
  const [user, setUser] = useState<User | null>(() => getSessionUser());

  const startSession = useCallback((next: User) => {
    setSessionUser(next);
    setUser(next);
  }, []);

  // Login simulado: a API não tem endpoint de login, então só conferimos se o e-mail
  // foi cadastrado neste navegador. A senha não é verificada (e nunca é salva).
  const login = useCallback(
    async (email: string) => {
      const found = findRegisteredUserByEmail(email);
      if (!found) throw { message: 'E-mail não cadastrado.' } satisfies AppError;
      startSession(found);
      return found;
    },
    [startSession],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      if (findRegisteredUserByEmail(input.email)) {
        throw {
          message: 'Este e-mail já está cadastrado.',
          fieldErrors: { email: 'E-mail já cadastrado.' },
        } satisfies AppError;
      }
      const created = await usersService.register({ ...input, email: input.email.trim() });
      saveRegisteredUser(created);
      startSession(created);
      return created;
    },
    [startSession],
  );

  const logout = useCallback(() => {
    setSessionUser(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, login, register, logout }),
    [user, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
