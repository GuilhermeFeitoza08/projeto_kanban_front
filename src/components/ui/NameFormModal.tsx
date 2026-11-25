import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { validateProjectName } from "@/lib/validation";
import { getErrorMessage } from "@/types/appError";

type ProjectFormModalProps = {
  title: string;
  initialName?: string;
  onSave: (name: string) => Promise<void>;
  onClose: () => void;
};

// Formulário usado para criar e para renomear projeto.
export function ProjectFormModal({ title, initialName = "", onSave, onClose }: ProjectFormModalProps) {
  const [name, setName] = useState(initialName);
  const [nameError, setNameError] = useState<string | undefined>();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validation = validateProjectName(name);
    setNameError(validation);
    if (validation) return;

    setSaving(true);
    setError("");
    try {
      await onSave(name.trim());
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {error && <Alert>{error}</Alert>}
        <Input
          label="Nome do projeto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={nameError}
          autoFocus
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" className="h-9 px-4" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" className="h-9 px-4" disabled={saving}>
            {saving ? "Salvando..." : "Salvar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
