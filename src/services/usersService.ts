import type { RegisterInput, User } from '@/types/user';
import { mockUsersService } from './mock/users';

/** Contrato do domínio users. As telas dependem só desta interface, nunca da implementação. */
export type UsersService = {
  register(input: RegisterInput): Promise<User>;
};

// Sprint 1: só a implementação mock (ver config.ts).
export const usersService: UsersService = mockUsersService;
