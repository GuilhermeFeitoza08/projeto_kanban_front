import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/button";
import { NameFormModal } from "@/components/ui/NameFormModal";
import { validateColumnName } from "@/lib/validation";
import { taskGroupsService } from "@/services/taskGroupsService";
import { getErrorMessage } from "@/types/appError";
import type { TaskGroup } from "@/types/taskGroup";
import { Column } from "./Column";

type BoardProps = {
  boardId: string;
  canEdit: boolean;
};

// Quadro Kanban: carrega as colunas (com as tarefas) e cuida das ações das colunas.
export function Board({ boardId, canEdit }: BoardProps) {
  const [columns, setColumns] = useState<TaskGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [renaming, setRenaming] = useState<TaskGroup | null>(null);

  useEffect(() => {
    taskGroupsService
      .listByBoard(boardId)
      .then((data) => setColumns(data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [boardId]);

  async function reload() {
    try {
      setColumns(await taskGroupsService.listByBoard(boardId));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function clearMessages() {
    setError("");
    setSuccess("");
  }

  // Roda uma ação, mostra a mensagem de sucesso (ou o erro) e recarrega as colunas.
  async function runAction(action: () => Promise<void>, successMessage: string) {
    clearMessages();
    try {
      await action();
      setSuccess(successMessage);
      reload();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleCreate(name: string) {
    clearMessages();
    // A API não reposiciona ao criar: a nova coluna vai depois da última.
    const lastPosition = columns.length > 0 ? Math.max(...columns.map((c) => c.position)) : -1;
    await taskGroupsService.create(boardId, name, lastPosition + 1);
    setShowCreate(false);
    setSuccess("Coluna criada.");
    reload();
  }

  async function handleRename(name: string) {
    if (!renaming) return;
    clearMessages();
    await taskGroupsService.rename(renaming.id, name);
    setRenaming(null);
    setSuccess("Coluna renomeada.");
    reload();
  }

  // Para mover, mandamos a posição da coluna vizinha: a API empurra as outras.
  function handleMove(index: number, direction: -1 | 1) {
    const column = columns[index];
    const neighbor = columns[index + direction];
    runAction(() => taskGroupsService.move(column.id, boardId, neighbor.position), "Coluna movida.");
  }

  function handleArchive(column: TaskGroup) {
    if (!confirm(`Arquivar a coluna "${column.name}"?`)) return;
    runAction(() => taskGroupsService.archive(column.id), "Coluna arquivada.");
  }

  function handleDelete(column: TaskGroup) {
    if (!confirm(`Excluir a coluna "${column.name}" e todas as tarefas dela? Não dá para desfazer.`)) return;
    runAction(() => taskGroupsService.remove(column.id), "Coluna excluída.");
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {canEdit && (
        <div>
          <Button className="h-10 px-4" onClick={() => setShowCreate(true)}>
            <Plus /> Nova Coluna
          </Button>
        </div>
      )}

      {success && <Alert variant="info">{success}</Alert>}
      {error && <Alert>{error}</Alert>}

      {loading && <p className="text-muted-foreground">Carregando colunas...</p>}

      {!loading && columns.length === 0 && !error && (
        <p className="text-muted-foreground">
          Este quadro ainda não tem colunas.{canEdit && " Clique em “Nova Coluna” para criar a primeira."}
        </p>
      )}

      {/* Só esta área rola na horizontal; a página continua do tamanho da tela. */}
      {columns.length > 0 && (
        <div className="flex items-start gap-4 overflow-x-auto pb-4">
          {columns.map((column, index) => (
            <Column
              key={column.id}
              column={column}
              canEdit={canEdit}
              isFirst={index === 0}
              isLast={index === columns.length - 1}
              onRename={() => setRenaming(column)}
              onMoveLeft={() => handleMove(index, -1)}
              onMoveRight={() => handleMove(index, 1)}
              onArchive={() => handleArchive(column)}
              onDelete={() => handleDelete(column)}
            />
          ))}
        </div>
      )}

      {showCreate && (
        <NameFormModal
          title="Nova coluna"
          label="Nome da coluna"
          validate={validateColumnName}
          onSave={handleCreate}
          onClose={() => setShowCreate(false)}
        />
      )}
      {renaming && (
        <NameFormModal
          title="Renomear coluna"
          label="Nome da coluna"
          initialName={renaming.name}
          validate={validateColumnName}
          onSave={handleRename}
          onClose={() => setRenaming(null)}
        />
      )}
    </div>
  );
}
