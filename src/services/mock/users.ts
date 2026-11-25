import type { User } from "@/types/user";
import type { UsersService } from "../usersService";
import { delay } from "./delay";

// Usuários falsos salvos no localStorage (sem senha).
const KEY = "ifp:mock:users";

function getUsers(): User[] {
  return JSON.parse(localStorage.getItem(KEY) ?? "[]");
}

function saveUsers(users: User[]) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export const mockUsersService: UsersService = {
  async register(username, email) {
    await delay();
    const users = getUsers();
    if (users.some((u) => u.email === email || u.username === username)) {
      throw { status: 409, message: "Username ou e-mail já cadastrado" };
    }
    const user = { id: crypto.randomUUID(), username, email };
    saveUsers([...users, user]);
    return user;
  },

  async findByEmail(email) {
    await delay();
    const user = getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw { status: 404, message: "Usuário não encontrado" };
    return user;
  },

  async getById(id) {
    await delay();
    const user = getUsers().find((u) => u.id === id);
    if (!user) throw { status: 404, message: "Usuário não encontrado" };
    return user;
  },

  async update(id, username, email) {
    await delay();
    const user = { id, username, email };
    saveUsers(getUsers().map((u) => (u.id === id ? user : u)));
    return user;
  },

  async changePassword() {
    // O mock não guarda senha, então não tem o que trocar.
    await delay();
  },
};
