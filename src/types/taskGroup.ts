import type { Task } from "./task";

// Coluna do quadro, já com as tarefas dela.
export type TaskGroup = {
  id: string;
  name: string;
  position: number;
  boardId: string;
  tasks: Task[];
};
