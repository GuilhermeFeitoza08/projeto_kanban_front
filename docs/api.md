# if-project API — referência para o frontend

Resumo da documentação oficial (`api-documentation.html`, branch `develop`).
Base dev: `http://localhost:8080` · JSON · Swagger: `/swagger-ui/index.html`
**Antes de integrar um módulo, confira no Swagger com o backend rodando.** Onde a
documentação HTML e o PDF do professor divergem, a coluna "Obs." indica.

## Header obrigatório

`X-User-Id: <uuid do usuário>`. Sem ele, todos os endpoints de `projects` e
DELETE/duplicate de `boards` retornam **500**.

## Users: `/api/v1/users`

| Método | Rota | Corpo | Resposta | Obs. |
|---|---|---|---|---|
| POST | `/api/v1/users` | `{username(3-10), email, password(4-8)}` | 200 `{id: uuid}` | cadastro |
| PATCH | `/api/v1/users/{id}` | `{username, email}` | 200 `{id}` | ⚠ path é Long no backend: falha com UUID |
| PATCH | `/api/v1/users/{id}/password` | `{oldPassword, newPassword}` | 200 `{id}` | ⚠ mesmo problema do Long |
| PATCH | `/api/v1/users/{id}/active` | — | 200 `{id}` | ⚠ mesmo problema do Long |

Não existe: login, GET de usuário, listagem/busca de usuários.

## Projects: `/api/v1/projects` (requer X-User-Id)

| Método | Rota | Corpo | Resposta |
|---|---|---|---|
| POST | `/api/v1/projects` | `{name(3-100)}` | 200 `{id}` |
| PUT | `/api/v1/projects/{id}` | `{name}` | 200 |
| GET | `/api/v1/projects?page=&size=` | — | 200 `[{id, name, ownerId, createdAt}]` |
| GET | `/api/v1/projects/{id}` | — | 200 `{projectId, name, ownerId, role, createdAt, archivedAt}` |
| DELETE | `/api/v1/projects/{id}` | — | 200 |
| PATCH | `/api/v1/projects/{id}/archive` | — | 200 `{id, archivedAt}` (cascata) |
| PATCH | `/api/v1/projects/{id}/restore` | — | 200 `{id}` |
| GET | `/api/v1/projects/archived?userId=` | — | 200 lista |
| POST | `/api/v1/projects/{id}/members` | `{userId, role}` | 200 `{projectId, userId}` · 409 se já existe |
| GET | `/api/v1/projects/{id}/members?page=&size=` | — | 200 `[{userId, username, email, role, joinedAt}]` |
| PATCH | `/api/v1/projects/{id}/members/{userId}` | `{role}` | 200 |
| DELETE | `/api/v1/projects/{id}/members/{userId}` | — | 200 `{projectId, userId}` |
| PATCH | `/api/v1/projects/{id}/transfer` | `{newOwnerId}` | 200 · 422 se não é membro |

Papéis: `OWNER` (tudo, único que transfere), `ADMIN` (edita, gerencia membros,
arquiva), `MEMBER` e `VIEWER` (não editam). Use o `role` do GET detalhe para
esconder botões. Projeto **não tem campo descrição** na API (o protótipo mostra um).

## Boards: `/api/v1/boards`

| Método | Rota | Corpo | Resposta |
|---|---|---|---|
| POST | `/api/v1/boards` | `{name(3-30), projectId}` | 200 `{id}` |
| GET | `/api/v1/boards/{id}` | — | 200 `{name, projectId, hexColor, isArchived}` |
| PATCH | `/api/v1/boards/{id}` | `{name, color}` | 200 `{id}` |
| GET | `/api/v1/boards/project/{projectId}` | — | 200 lista |
| DELETE | `/api/v1/boards/{id}` | — (X-User-Id) | 204 |
| POST | `/api/v1/boards/{id}/duplicate` | `{newBoardName}` (X-User-Id) | 201 `{newBoardId}`, copia colunas, não tarefas |

## Task groups (colunas): `/api/v1/task_group`

| Método | Rota | Corpo | Resposta | Obs. |
|---|---|---|---|---|
| POST | `/api/v1/task_group` | `{name, position, boardId}` | 200 `{id}` | |
| PATCH | `/api/v1/task_group/{id}/rename` | `{name}` | 200 `{id}` | PDF diz `PATCH /{id}`; o HTML (código) diz `/rename` |
| PATCH | `/api/v1/task_group/{id}/move` | `{newPosition, boardId}` | 200 `{id}` | reindexa as outras |
| PATCH | `/api/v1/task_group/{id}/archive` | — | 200 `{id}` | |
| DELETE | `/api/v1/task_group/{id}` | — | 200 `{id}` | cascata |

## Tasks (cards): `/task` (sem /api/v1)

| Método | Rota | Corpo | Resposta |
|---|---|---|---|
| POST | `/task` | `{taskGroupId, creatorId, assigneeId, title, description, priority, position, dueDate}` | 201 **sem corpo** (não devolve id) |
| PUT | `/task/{id}` | `{title, description}` (null = não altera) | 200 `{id, title, description, isAchived}` (sic) |
| PATCH | `/task/{id}/archived` | — | 204 |
| PATCH | `/task/{id}/activate` | — | 204 |
| GET | `/task/test` | — | teste, ignore |

`priority`: `LOW | MEDIUM | HIGH`. `dueDate`: ISO `2026-11-10T23:59:00`.

## Subtasks: `/api/v1/subtasks` (módulo duplicado no backend)

| Método | Rota | Corpo | Resposta | Obs. |
|---|---|---|---|---|
| POST | `/api/v1/subtasks` | `{taskID, texto, posicao}` | 201 sem corpo | |
| GET | `/api/v1/subtasks/task-groups/{taskId}` | — | 200 **corpo vazio (bug)** | PDF diz `/task/{taskId}` |
| PATCH | `/api/v1/subtasks/{id}/texto?texto=` | query param | 200 | PDF diz `PATCH /{id}` |
| PATCH | `/api/v1/subtasks/{id}/status?status=true` | query param | 200 | |
| PATCH | `/api/v1/subtasks/{id}/toggle` | — | 200 `{id, isCompleted}` | |
| DELETE | `/api/v1/subtasks/{id}` | — | 200 | |
| POST | `/api/v1/subtasks/conversion` | `{subtaskId, title, newDescription, priority, dueDate}` | 200 | 404 se não existe, 400 se concluída |

## Erros

- Projects: `{ status, error, message, timestamp }`, com códigos 403/404/409/422
- Subtasks: `{ error }` ou `{ "campo": "mensagem" }` (validação), 400/404
- Demais módulos: padrão do Spring ou 500 genérico

## Lacunas: o que o Kanban precisa e a API NÃO tem

Use mock para estes itens e registre-os no README como limitação:

1. **Listar colunas de um quadro.** Não há `GET` de task_group.
2. **Listar tarefas de uma coluna ou quadro.** Não há nenhum `GET` de task.
3. **Mover card entre colunas / reordenar.** `PUT /task/{id}` só aceita título e
   descrição; não muda `taskGroupId`, `position`, prioridade, responsável nem prazo.
4. **Pegar o id da tarefa criada.** O `POST /task` retorna 201 sem corpo.
5. **Listar subtarefas.** O endpoint existe, mas retorna corpo vazio.
6. **Login, GET de usuário e busca de usuários** (para "Adicionar membro" e
   "Responsável"). Só a listagem de membros do projeto existe.
7. **Descrição do projeto** e **foto de perfil** (aparecem no protótipo).
8. **Users PATCH** com Long × UUID: editar perfil e trocar senha devem falhar.
9. **CORS** não configurado: use o proxy do Vite.
