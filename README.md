# IF Project — Frontend Kanban

Frontend em React + TypeScript para gerenciar projetos com quadros Kanban (estilo Trello).
Projeto acadêmico de ADS/IFCE, entregue em 6 sprints semanais.

## Como rodar

Pré-requisito: Node 20+.

```bash
npm install
npm run dev      # http://localhost:5173
```

Outros comandos: `npm run build`, `npm run lint`.

## Sprint 1: fundação ✅

- Vite + React + TypeScript, Tailwind CSS
- React Router com rotas públicas (`/login`, `/cadastro`) e protegidas (`/dashboard`, `/projetos`, `/perfil`)
- Estrutura de pastas (`components`, `pages`, `services`, `contexts`, `hooks`, `types`, `routes`)
- Layout com sidebar (Dashboard, Projetos, Perfil, Sair)
- Cadastro e login **simulados** com `AuthContext`, e rota protegida (`ProtectedRoute`)

As páginas Dashboard, Projetos e Perfil exibem "Disponível na Sprint 2".

## Limitações (Sprint 1)

- **Cadastro e login simulados**, sem backend: o cadastro guarda `{ id, username, email }` no
  `localStorage` (a senha **nunca** é salva). O login procura o e-mail entre os cadastros deste navegador,
  então a senha só tem o formato validado (4 a 8 caracteres). A API não tem endpoint de login.
- A integração com `POST /api/v1/users` entra na Sprint 2 (troca de `mock` para `http` em
  `src/services/config.ts`).
- "Esqueceu a senha?" fica desabilitado: a API não tem esse recurso.
