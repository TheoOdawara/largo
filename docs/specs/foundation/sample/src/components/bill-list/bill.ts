const DAY = 86_400_000;

export type Bill = {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  /** Em centavos: dinheiro nunca é número quebrado. */
  readonly cents: number;
  /** Data no formato AAAA-MM-DD. */
  readonly due: string;
  readonly paid: boolean;
};

export const GROUPS = ["late", "week", "later", "paid"] as const;
export type Group = (typeof GROUPS)[number];

export function daysUntil(due: string, today: string): number {
  return (Date.parse(due) - Date.parse(today)) / DAY;
}

export function groupOf(bill: Bill, today: string): Group {
  if (bill.paid) return "paid";
  const days = daysUntil(bill.due, today);
  if (days < 0) return "late";
  return days <= 7 ? "week" : "later";
}

export function total(bills: readonly Bill[]): number {
  return bills.reduce((sum, bill) => sum + bill.cents, 0);
}
