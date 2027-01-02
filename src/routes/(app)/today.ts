/** Escreve a data como título, como em "Quinta, 31 de dezembro". Sem fuso, vale o do aparelho. */
export function formatToday(date: Date, timeZone?: string): string {
  const text = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone,
  })
    .format(date)
    .replace('-feira', '');

  return text.charAt(0).toUpperCase() + text.slice(1);
}
