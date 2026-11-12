import type { User } from '@/types/user';

// Login simulado: a API não tem endpoint de login nem GET de usuário. Por isso
// guardamos aqui os usuários cadastrados neste navegador (sem senha) e a sessão atual.
const USERS_KEY = 'ifp:users';
const SESSION_KEY = 'ifp:session';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getRegisteredUsers(): User[] {
  return readJson<User[]>(USERS_KEY, []);
}

export function findRegisteredUserByEmail(email: string): User | undefined {
  const normalized = email.trim().toLowerCase();
  return getRegisteredUsers().find((u) => u.email.toLowerCase() === normalized);
}

export function saveRegisteredUser(user: User): void {
  const others = getRegisteredUsers().filter((u) => u.email.toLowerCase() !== user.email.toLowerCase());
  localStorage.setItem(USERS_KEY, JSON.stringify([...others, user]));
}

export function getSessionUser(): User | null {
  return readJson<User | null>(SESSION_KEY, null);
}

export function setSessionUser(user: User | null): void {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}
