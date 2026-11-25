import { Archive, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "@/lib/date";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  isOwner: boolean;
  onRename: () => void;
  onArchive: () => void;
  onDelete: () => void;
};

export function ProjectCard({ project, isOwner, onRename, onArchive, onDelete }: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div className="size-9 rounded-lg bg-blue-500" />
        <div className="flex gap-1">
          <button type="button" title="Renomear" onClick={onRename} className="rounded p-1.5 text-muted-foreground hover:bg-muted">
            <Pencil className="size-4" />
          </button>
          <button type="button" title="Arquivar" onClick={onArchive} className="rounded p-1.5 text-muted-foreground hover:bg-muted">
            <Archive className="size-4" />
          </button>
          {/* Só o dono pode excluir */}
          {isOwner && (
            <button type="button" title="Excluir" onClick={onDelete} className="rounded p-1.5 text-destructive hover:bg-muted">
              <Trash2 className="size-4" />
            </button>
          )}
        </div>
      </div>
      <div>
        {/* O nome leva para a tela do projeto. */}
        <h3 className="font-semibold">
          <Link to={`/projetos/${project.id}`} className="hover:text-primary hover:underline">
            {project.name}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground">
          Criado em {formatDate(project.createdAt)}
        </p>
      </div>
    </div>
  );
}
