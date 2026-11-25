import type { ArchivedProject, Project } from "@/types/project";
import { api } from "../api";
import type { ProjectsService } from "../projectsService";

export const httpProjectsService: ProjectsService = {
  async list() {
    // A API pagina os resultados; pedimos 100 para vir tudo de uma vez.
    const response = await api.get<Project[]>("/api/v1/projects", {
      params: { page: 0, size: 100 },
    });
    return response.data;
  },

  async listArchived(userId) {
    const response = await api.get<ArchivedProject[]>("/api/v1/projects/archived", {
      params: { userId, page: 0, size: 100 },
    });
    return response.data;
  },

  async create(name) {
    await api.post("/api/v1/projects", { name });
  },

  async rename(id, name) {
    await api.put(`/api/v1/projects/${id}`, { name });
  },

  async archive(id) {
    await api.patch(`/api/v1/projects/${id}/archive`);
  },

  async restore(id) {
    await api.patch(`/api/v1/projects/${id}/restore`);
  },

  async remove(id) {
    await api.delete(`/api/v1/projects/${id}`);
  },
};
