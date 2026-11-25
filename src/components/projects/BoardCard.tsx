import { Copy, Trash2 } from "lucide-react";
import { Link } from "react-router";
import type { Board } from "@/types/board";

type BoardCardProps = {
  board: Board;
  projectId: string;
  canEdit: boolean;
  onDuplicate: () => void;
  onDelete: () => void;
};

export function BoardCard({ board, projectId, canEdit, onDuplicate, onDelete }: BoardCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
      {/* Cor que vem da API (colorHex). */}
      <span className="size-9 shrink-0 rounded-lg border" style={{ backgroundColor: board.colorHex }} />
      <Link
        to={`/projetos/${projectId}/quadros/${board.id}`}
        className="min-w-0 flex-1 truncate font-medium hover:text-primary hover:underline"
      >
        {board.name}
      </Link>
      {canEdit && (
        <div className="flex gap-1">
          <button
            type="button"
            title="Duplicar"
            aria-label={`Duplicar quadro ${board.name}`}
            onClick={onDuplicate}
            className="rounded p-1.5 text-muted-foreground hover:bg-muted"
          >
            <Copy className="size-4" />
          </button>
          <button
            type="button"
            title="Excluir"
            aria-label={`Excluir quadro ${board.name}`}
            onClick={onDelete}
            className="rounded p-1.5 text-destructive hover:bg-muted"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
