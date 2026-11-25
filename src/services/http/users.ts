import type { User } from "@/types/user";
import { api } from "../api";
import type { UsersService } from "../usersService";

export const httpUsersService: UsersService = {
  async register(username, email, password) {
    // A API devolve só o id do usuário criado.
    const response = await api.post("/api/v1/users", { username, email, password });
    return { id: response.data.id, username, email };
  },

  async findByEmail(email) {
    const response = await api.get<User>("/api/v1/users/search", { params: { email } });
    return response.data;
  },

  async getById(id) {
    const response = await api.get<User>(`/api/v1/users/${id}`);
    return response.data;
  },

  async update(id, username, email) {
    await api.patch(`/api/v1/users/${id}`, { username, email });
    return { id, username, email };
  },

  async changePassword(id, oldPassword, newPassword) {
    await api.patch(`/api/v1/users/${id}/password`, { oldPassword, newPassword });
  },
};
