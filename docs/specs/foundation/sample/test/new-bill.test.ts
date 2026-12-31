import { expect, test } from "bun:test";
import { newBillForm } from "../src/components/bill-list/new-bill";

test("o formulário entrega o valor em centavos e a descrição sem espaços", () => {
  expect(
    newBillForm.parse({ title: " Luz ", cents: "1.500,00", due: "2027-01-05" }),
  ).toEqual({
    title: "Luz",
    cents: 150_000,
    due: "2027-01-05",
  });
});
