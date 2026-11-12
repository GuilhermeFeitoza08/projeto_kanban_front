# Requisitos: Gerenciador de Projetos Kanban

Resumo do documento do professor (`Projeto_Kanban_ReactJS_corrigido_v2.pdf`).

## Objetivo

Frontend em React + TypeScript, estilo Trello, com escopo reduzido. Entrega funcional
em 6 sprints de 7 dias, com demonstração no fim de cada sprint.

## No escopo

- Cadastro e login **simulados**; header `X-User-Id` nas chamadas
- Perfil: ver/editar username e e-mail; trocar senha
- Dashboard com resumo dos projetos
- Projetos: criar, ver, editar, arquivar/restaurar; gerenciar membros
- Quadros: criar, consultar, duplicar, excluir
- Colunas: criar, renomear, mover, arquivar
- Cards: criar, editar, arquivar, mover entre colunas, reordenar (se der tempo)
- Card com prioridade, responsável, prazo e checklist (subtarefas)
- Estados de carregamento, sucesso, erro e vazio em todas as telas

## Fora do escopo

Chat/comentários, notificações, automações, relatórios, calendário/timeline, upload
de arquivos, integrações externas e autenticação real com permissões granulares.

## Telas (ver docs/telas.png)

1. Login · 2. Cadastro · 3. Dashboard (cards de projeto + "Novo Projeto")
4. Perfil (dados + alterar senha) · 5. Detalhes do projeto (abas: Visão geral,
Membros, Quadros, Configurações) · 6. Membros · 7. Quadro Kanban (seletor de
sprint/quadro, "Nova Coluna") · 8. Modal criar/editar card · 9. Modal detalhes do
card (checklist, "Mover para...") · 10. Configurações do projeto (renomear, arquivar)

Layout: sidebar escura fixa (Dashboard, Projetos, Perfil, Sair), conteúdo claro,
botões azuis. Prioridade: Alta = vermelho, Média = amarelo, Baixa = verde.

## Kanban

- Componentes: `Board` (estado geral), `Column`, `TaskCard`, `TaskModal`, `Checklist`
- Estado: colunas, cards, card selecionado, modal aberto, loading, erro
- Card pertence a uma coluna; responsável é um usuário; checklist pertence ao card
- Ao mover: atualizar coluna e posição na tela e persistir (API ou mock)
- Criar e editar usam o mesmo formulário
- Colunas horizontais com scroll; cada coluna mostra título, contagem e botão "+"

## Sprints

| Sprint | Dias | Foco | Entrega |
|---|---|---|---|
| 1 | 1–7 | Vite+React+TS, Router, pastas, layout, login/cadastro, rota protegida | App navegável com login simulado |
| 2 | 8–14 | Dashboard, perfil, integração users, X-User-Id, CRUD/arquivar projetos, loading/erros | Perfil e projetos funcionando |
| 3 | 15–21 | Tela do projeto, quadro com colunas, CRUD/arquivar colunas, cards de exemplo, responsivo | Kanban visual |
| 4 | 22–28 | Criar/editar/arquivar card, modal, prioridade/responsável/prazo, mover card | Cards completos |
| 5 | 29–35 | Membros, responsáveis, checklist, persistência real, erros e estados vazios | Versão integrada; mocks identificados |
| 6 | 36–42 | Bugs, responsividade, testes dos fluxos, README, apresentação, limitações | Entrega final |

## Tecnologias recomendadas

React + TS + Vite, React Router, Fetch ou Axios, CSS Modules/Tailwind,
Context API ou Zustand, @dnd-kit/core (ou botões "Mover para...").
