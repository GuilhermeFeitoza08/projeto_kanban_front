// Projeto como vem de GET /api/v1/projects
export type Project = {
  id: string;
  name: string;
  ownerId: string;
  createdAt: string;
};

// Projeto arquivado, como vem de GET /api/v1/projects/archived
export type ArchivedProject = {
  id: string;
  name: string;
  archivedAt: string;
};
