// Usuário logado. A senha nunca é guardada no front.
export type User = {
  id: string;
  username: string;
  email: string;
};

export type RegisterInput = {
  username: string;
  email: string;
  password: string;
};
