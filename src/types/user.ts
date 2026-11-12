/** Usuário como o frontend o guarda. A senha nunca faz parte deste tipo. */
export type User = {
  id: string; // UUID devolvido por POST /api/v1/users
  username: string;
  email: string;
};

export type RegisterInput = {
  username: string;
  email: string;
  password: string;
};
