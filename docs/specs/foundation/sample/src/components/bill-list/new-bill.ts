import * as z from "zod";
import { parseMoney } from "../../format";

/** O que a API aceita. O formulário parte deste mesmo esquema. */
export const newBill = z.object({
  title: z.string().trim().min(1, "Escreva uma descrição."),
  cents: z.int().positive("Escreva um valor maior que zero."),
  due: z.iso.date("Escolha a data de vencimento."),
});

/** O mesmo esquema, com o valor chegando como texto: "1.500,00". */
export const newBillForm = newBill.extend({
  cents: z
    .string()
    .transform((text) => parseMoney(text) ?? 0)
    .pipe(newBill.shape.cents),
});
