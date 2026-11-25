import { createContext } from "react";
import type { RegisterInput, User } from "@/types/user";

export type AuthContextValue = {
  user: User | null;
  login(email: string): Promise<void>;
  register(input: RegisterInput): Promise<void>;
  updateUser(user: User): void;
  logout(): void;
};

// Fica separado do Provider para o Fast Refresh funcionar.
export const AuthContext = createContext<AuthContextValue | null>(null);
