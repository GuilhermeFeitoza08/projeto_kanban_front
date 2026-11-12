import type { RegisterInput, User } from '@/types/user';
import type { UsersService } from '../usersService';
import { delay } from './delay';

export const mockUsersService: UsersService = {
  async register(input: RegisterInput): Promise<User> {
    await delay();
    // Imita a API: gera um UUID e "devolve" o id. A senha é descartada.
    return { id: crypto.randomUUID(), username: input.username, email: input.email };
  },
};
