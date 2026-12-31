import { expect, test } from "bun:test";
import { type Bill, groupOf } from "../src/components/bill-list/bill";
import { parseMoney } from "../src/format";

const bill = (due: string, paid = false): Bill => ({
  id: "1",
  title: "Luz",
  category: "Moradia",
  cents: 1,
  due,
  paid,
});

test.each([
  ["2026-12-30", false, "late"],
  ["2026-12-31", false, "week"],
  ["2027-01-07", false, "week"],
  ["2027-01-08", false, "later"],
  ["2026-12-30", true, "paid"],
] as const)("conta de %s, paga %p, fica em %s", (due, paid, group) => {
  expect(groupOf(bill(due, paid), "2026-12-31")).toBe(group);
});

test.each([
  ["1.500,00", 150_000],
  ["99,9", 9990],
  ["142", 14_200],
  ["0", null],
  ["12,345", null],
  ["1.50", null],
  ["-5", null],
] as const)("lê %p como %p centavos", (text, cents) => {
  expect(parseMoney(text)).toBe(cents);
});
