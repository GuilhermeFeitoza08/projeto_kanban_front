import type { TaskGroup } from "@/types/taskGroup";
import { dataSource } from "./config";
import { httpTaskGroupsService } from "./http/taskGroups";
import { mockTaskGroupsService } from "./mock/taskGroups";

// Colunas do quadro.
export type TaskGroupsService = {
  listByBoard(boardId: string): Promise<TaskGroup[]>;
  create(boardId: string, name: string, position: number): Promise<void>;
  rename(id: string, name: string): Promise<void>;
  move(id: string, boardId: string, newPosition: number): Promise<void>;
  archive(id: string): Promise<void>;
  remove(id: string): Promise<void>;
};

export const taskGroupsService: TaskGroupsService =
  dataSource.taskGroups === "http" ? httpTaskGroupsService : mockTaskGroupsService;
