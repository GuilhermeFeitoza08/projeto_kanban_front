// A API manda datas assim: "2026-11-25T17:30:48.455558".
// Pegamos só a parte da data e montamos dd/mm/aaaa, sem depender do new Date().
export function formatDate(value: string): string {
  const [year, month, day] = value.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}
