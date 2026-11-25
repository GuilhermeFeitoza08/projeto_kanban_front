// Prioridade como a API guarda. Na tela: Baixa, Média e Alta.
export type Priority = "LOW" | "MEDIUM" | "HIGH";

// Tarefa (card), como vem dentro de cada coluna em GET /api/v1/task_group/board/{id}
export type Task = {
  id: string;
  taskGroupId: string;
  creatorId: string;
  assigneeId: string | null;
  title: string;
  description: string | null;
  priority: Priority | null;
  position: number;
  dueDate: string | null;
  isArchived: boolean;
};
