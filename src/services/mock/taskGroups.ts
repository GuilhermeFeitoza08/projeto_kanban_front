import type { TaskGroup } from "@/types/taskGroup";
import type { TaskGroupsService } from "../taskGroupsService";
import { delay } from "./delay";

// Colunas falsas salvas no localStorage. As tarefas ficam vazias até a Sprint 4.
const KEY = "ifp:mock:taskGroups";

type MockTaskGroup = TaskGroup & { archived: boolean };

function getGroups(): MockTaskGroup[] {
  return JSON.parse(localStorage.getItem(KEY) ?? "[]");
}

function saveGroups(groups: MockTaskGroup[]) {
  localStorage.setItem(KEY, JSON.stringify(groups));
}

export const mockTaskGroupsService: TaskGroupsService = {
  async listByBoard(boardId) {
    await delay();
    return getGroups()
      .filter((g) => g.boardId === boardId && !g.archived)
      .sort((a, b) => a.position - b.position);
  },

  async create(boardId, name, position) {
    await delay();
    saveGroups([...getGroups(), { id: crypto.randomUUID(), name, position, boardId, tasks: [], archived: false }]);
  },

  async rename(id, name) {
    await delay();
    saveGroups(getGroups().map((g) => (g.id === id ? { ...g, name } : g)));
  },

  async move(id, _boardId, newPosition) {
    await delay();
    // Igual à API: troca de lugar com a coluna que estava na posição de destino.
    const groups = getGroups();
    const moving = groups.find((g) => g.id === id);
    if (!moving) return;
    const oldPosition = moving.position;
    saveGroups(
      groups.map((g) => {
        if (g.id === id) return { ...g, position: newPosition };
        if (g.boardId === moving.boardId && g.position === newPosition) return { ...g, position: oldPosition };
        return g;
      }),
    );
  },

  async archive(id) {
    await delay();
    saveGroups(getGroups().map((g) => (g.id === id ? { ...g, archived: true } : g)));
  },

  async remove(id) {
    await delay();
    saveGroups(getGroups().filter((g) => g.id !== id));
  },
};
