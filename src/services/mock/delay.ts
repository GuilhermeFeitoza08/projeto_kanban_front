/** Atraso artificial para os estados de carregamento aparecerem no mock. */
export function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
