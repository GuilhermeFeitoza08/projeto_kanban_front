// Formato de erro que os services devolvem para as telas.
export type AppError = {
  message: string;
  status?: number;
  fieldErrors?: Record<string, string>;
};

export function isAppError(value: unknown): value is AppError {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export function getErrorMessage(error: unknown): string {
  if (isAppError(error)) return error.message;
  return "Erro inesperado. Tente novamente.";
}
