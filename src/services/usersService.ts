import type { User } from "@/types/user";
import { dataSource } from "./config";
import { httpUsersService } from "./http/users";
import { mockUsersService } from "./mock/users";

// O que o sistema sabe fazer com usuários. As telas só usam isto aqui.
export type UsersService = {
  register(username: string, email: string, password: string): Promise<User>;
  findByEmail(email: string): Promise<User>;
  getById(id: string): Promise<User>;
  update(id: string, username: string, email: string): Promise<User>;
  changePassword(id: string, oldPassword: string, newPassword: string): Promise<void>;
};

export const usersService: UsersService =
  dataSource.users === "http" ? httpUsersService : mockUsersService;
