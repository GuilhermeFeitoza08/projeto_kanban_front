/**
 * Fonte de dados por domínio: 'mock' guarda em localStorage, 'http' chamará a API real.
 * Na Sprint 1 só existe o domínio users, em mock. A integração com a API
 * (POST /api/v1/users) entra na Sprint 2: basta criar services/http/users.ts e trocar aqui.
 */
export const dataSource = {
  users: 'mock',
} as const;
