import type { Board } from "@/types/board";
import { api } from "../api";
import type { BoardsService } from "../boardsService";

export const httpBoardsService: BoardsService = {
  async listByProject(projectId) {
    // A lista vem dentro de { boards: [...] } e só traz os quadros não arquivados.
    const response = await api.get<{ boards: Board[] }>(`/api/v1/boards/project/${projectId}`);
    return response.data.boards;
  },

  async create(projectId, name) {
    await api.post("/api/v1/boards", { name, projectId });
  },

  async duplicate(id, newName) {
    // Copia as colunas, mas não as tarefas.
    await api.post(`/api/v1/boards/${id}/duplicate`, { newBoardName: newName });
  },

  async remove(id) {
    await api.delete(`/api/v1/boards/${id}`);
  },
};
