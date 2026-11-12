import { createContext } from 'react';
import type { RegisterInput, User } from '@/types/user';

export type AuthContextValue = {
  user: User | null;
  login(email: string): Promise<User>;
  register(input: RegisterInput): Promise<User>;
  logout(): void;
};

// Fica separado do Provider para o Fast Refresh funcionar (um arquivo .tsx só exporta componentes).
export const AuthContext = createContext<AuthContextValue | null>(null);
