import type { Board } from "@/types/board";
import type { BoardsService } from "../boardsService";
import { delay } from "./delay";

// Quadros falsos salvos no localStorage.
const KEY = "ifp:mock:boards";

type MockBoard = Board & { projectId: string };

function getBoards(): MockBoard[] {
  return JSON.parse(localStorage.getItem(KEY) ?? "[]");
}

function saveBoards(boards: MockBoard[]) {
  localStorage.setItem(KEY, JSON.stringify(boards));
}

export const mockBoardsService: BoardsService = {
  async listByProject(projectId) {
    await delay();
    return getBoards().filter((b) => b.projectId === projectId);
  },

  async create(projectId, name) {
    await delay();
    saveBoards([...getBoards(), { id: crypto.randomUUID(), name, projectId, colorHex: "#ebecf0" }]);
  },

  async duplicate(id, newName) {
    await delay();
    const original = getBoards().find((b) => b.id === id);
    if (!original) throw { status: 404, message: "Quadro não encontrado" };
    // Simplificação do mock: copia só o quadro, sem as colunas.
    saveBoards([...getBoards(), { ...original, id: crypto.randomUUID(), name: newName }]);
  },

  async remove(id) {
    await delay();
    saveBoards(getBoards().filter((b) => b.id !== id));
  },
};
