/** Formato de erro que as telas recebem dos services. */
export type AppError = {
  message: string;
  fieldErrors?: Record<string, string>;
};

export function isAppError(value: unknown): value is AppError {
  return typeof value === 'object' && value !== null && typeof (value as AppError).message === 'string';
}
