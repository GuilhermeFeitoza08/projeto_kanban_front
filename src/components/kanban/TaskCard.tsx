import { CalendarDays } from "lucide-react";
import { formatDate } from "@/lib/date";
import type { Priority, Task } from "@/types/task";

// Texto e cor de cada prioridade (Alta = vermelho, Média = amarelo, Baixa = verde).
const priorityLabel: Record<Priority, string> = { HIGH: "Alta", MEDIUM: "Média", LOW: "Baixa" };
const priorityColor: Record<Priority, string> = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-amber-100 text-amber-800",
  LOW: "bg-green-100 text-green-700",
};

type TaskCardProps = { task: Task };

// Card de tarefa, só para visualizar. Criar e editar entram na Sprint 4.
export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border bg-card p-3 shadow-xs">
      <h4 className="text-sm font-medium">{task.title}</h4>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {task.priority && (
          <span className={`rounded px-1.5 py-0.5 font-medium ${priorityColor[task.priority]}`}>
            {priorityLabel[task.priority]}
          </span>
        )}
        {task.dueDate && (
          <span className="flex items-center gap-1 text-muted-foreground">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </article>
  );
}
