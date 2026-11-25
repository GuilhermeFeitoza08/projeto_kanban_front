import { useState } from "react";
import { Archive, ChevronLeft, ChevronRight, EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import type { TaskGroup } from "@/types/taskGroup";
import { TaskCard } from "./TaskCard";

type ColumnProps = {
  column: TaskGroup;
  canEdit: boolean;
  isFirst: boolean;
  isLast: boolean;
  onRename: () => void;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onArchive: () => void;
  onDelete: () => void;
};

export function Column({
  column,
  canEdit,
  isFirst,
  isLast,
  onRename,
  onMoveLeft,
  onMoveRight,
  onArchive,
  onDelete,
}: ColumnProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fecha o menu e executa a ação escolhida.
  function choose(action: () => void) {
    setMenuOpen(false);
    action();
  }

  const menuItem = "flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-muted disabled:opacity-40";

  return (
    <section className="flex w-72 shrink-0 flex-col gap-3 rounded-xl bg-slate-100 p-3" aria-label={`Coluna ${column.name}`}>
      <header className="relative flex items-center justify-between gap-2">
        <h3 className="truncate font-semibold" title={column.name}>
          {column.name} <span className="font-normal text-muted-foreground">({column.tasks.length})</span>
        </h3>

        {canEdit && (
          <button
            type="button"
            aria-label={`Ações da coluna ${column.name}`}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded p-1 text-muted-foreground hover:bg-slate-200"
          >
            <EllipsisVertical className="size-4" />
          </button>
        )}

        {menuOpen && (
          <div className="absolute top-8 right-0 z-10 w-48 rounded-lg border bg-card p-1 shadow-lg">
            <button type="button" className={menuItem} onClick={() => choose(onRename)}>
              <Pencil className="size-4" /> Renomear
            </button>
            <button type="button" className={menuItem} disabled={isFirst} onClick={() => choose(onMoveLeft)}>
              <ChevronLeft className="size-4" /> Mover para a esquerda
            </button>
            <button type="button" className={menuItem} disabled={isLast} onClick={() => choose(onMoveRight)}>
              <ChevronRight className="size-4" /> Mover para a direita
            </button>
            <button type="button" className={menuItem} onClick={() => choose(onArchive)}>
              <Archive className="size-4" /> Arquivar
            </button>
            <button type="button" className={`${menuItem} text-destructive`} onClick={() => choose(onDelete)}>
              <Trash2 className="size-4" /> Excluir
            </button>
          </div>
        )}
      </header>

      <div className="flex flex-col gap-2">
        {column.tasks.length === 0 && <p className="py-4 text-center text-sm text-muted-foreground">Nenhuma tarefa</p>}
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
}
