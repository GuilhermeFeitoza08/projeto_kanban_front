import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { validateProjectName } from "@/lib/validation";
import { projectsService } from "@/services/projectsService";
import { getErrorMessage } from "@/types/appError";
import type { ProjectDetails } from "@/types/project";

type ProjectSettingsProps = {
  project: ProjectDetails;
  onRenamed: (name: string) => void;
};

// Aba Configurações (tela 10): renomear e arquivar o projeto.
export function ProjectSettings({ project, onRenamed }: ProjectSettingsProps) {
  const navigate = useNavigate();
  const [name, setName] = useState(project.name);
  const [nameError, setNameError] = useState<string | undefined>();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setError("");
    const validation = validateProjectName(name);
    setNameError(validation);
    if (validation) return;

    setSaving(true);
    try {
      await projectsService.rename(project.id, name.trim());
      onRenamed(name.trim());
      setMessage("Nome do projeto atualizado.");
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setSaving(false);
  }

  async function handleArchive() {
    if (!confirm(`Arquivar o projeto "${project.name}"? Os quadros dele também serão arquivados.`)) return;
    setError("");
    try {
      await projectsService.archive(project.id);
      // Projeto arquivado sai do Dashboard; vamos para a lista de arquivados.
      navigate("/projetos");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <form onSubmit={handleSave} noValidate className="flex flex-col gap-4 rounded-xl border bg-card p-6 lg:col-span-2">
        <h2 className="text-lg font-semibold">Informações do projeto</h2>
        {message && <Alert variant="info">{message}</Alert>}
        {error && <Alert>{error}</Alert>}
        <Input label="Nome do projeto" value={name} onChange={(e) => setName(e.target.value)} error={nameError} />
        {/* A API não tem descrição de projeto, por isso o campo do protótipo não aparece. */}
        <div>
          <Button type="submit" className="h-10 px-4" disabled={saving}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </form>

      <div className="flex flex-col gap-3 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Ações do projeto</h2>
        <Button variant="destructive" className="h-10 px-4" onClick={handleArchive}>
          Arquivar projeto
        </Button>
        <p className="text-sm text-muted-foreground">
          O projeto será movido para a lista de projetos arquivados.
        </p>
      </div>
    </div>
  );
}
