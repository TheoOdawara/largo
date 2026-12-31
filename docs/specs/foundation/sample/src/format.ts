const money = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2 });
const relative = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

export const formatMoney = (cents: number): string => money.format(cents / 100);
export const formatDays = (days: number): string =>
  relative.format(days, "day");

/** Lê "1.500,00", "99,9" ou "142" e devolve centavos; devolve null se não for um valor maior que zero. */
export function parseMoney(text: string): number | null {
  const match = /^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?$/.exec(text.trim());
  if (!match?.[1]) return null;
  const cents =
    Number(match[1].replaceAll(".", "")) * 100 +
    Number((match[2] ?? "").padEnd(2, "0"));
  return cents > 0 ? cents : null;
}
