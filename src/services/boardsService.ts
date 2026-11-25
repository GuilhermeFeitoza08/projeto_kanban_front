import type { Board } from "@/types/board";
import { dataSource } from "./config";
import { httpBoardsService } from "./http/boards";
import { mockBoardsService } from "./mock/boards";

export type BoardsService = {
  listByProject(projectId: string): Promise<Board[]>;
  create(projectId: string, name: string): Promise<void>;
  duplicate(id: string, newName: string): Promise<void>;
  remove(id: string): Promise<void>;
};

export const boardsService: BoardsService =
  dataSource.boards === "http" ? httpBoardsService : mockBoardsService;
