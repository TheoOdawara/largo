import "./components/app-toast/app-toast";
import "./components/bill-list/bill-list";
import type { Bill } from "./components/bill-list/bill";
import { newBillForm } from "./components/bill-list/new-bill";
import { find } from "./dom";
import { bindForm } from "./form";

const TODAY = "2026-12-31";

let bills: readonly Bill[] = [
  {
    id: "1",
    title: "Luz",
    category: "Moradia",
    cents: 142_30,
    due: "2026-12-28",
    paid: false,
  },
  {
    id: "2",
    title: "Aluguel",
    category: "Moradia",
    cents: 1500_00,
    due: "2027-01-05",
    paid: false,
  },
  {
    id: "3",
    title: "Internet",
    category: "Moradia",
    cents: 99_90,
    due: "2027-01-05",
    paid: false,
  },
  {
    id: "4",
    title: "Matrícula da faculdade",
    category: "Educação",
    cents: 890_00,
    due: "2027-01-08",
    paid: false,
  },
  {
    id: "5",
    title: "IPVA, cota única",
    category: "Transporte",
    cents: 1240_00,
    due: "2027-01-20",
    paid: false,
  },
  {
    id: "6",
    title: "Condomínio",
    category: "Moradia",
    cents: 480_00,
    due: "2026-12-10",
    paid: true,
  },
];

const list = document.querySelector("bill-list")!;
const toast = document.querySelector("app-toast")!;
const form = find(document, "#new-bill form", HTMLFormElement);

function update(next: readonly Bill[]): void {
  bills = next;
  const render = () => list.show(bills, TODAY);
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !document.startViewTransition
  )
    render();
  else document.startViewTransition(render);
}

list.show(bills, TODAY);

list.addEventListener("bill-toggle", ({ detail }) => {
  const before = bills;
  update(bills.map((bill) => (bill.id === detail.id ? detail : bill)));
  toast.show(
    detail.paid
      ? `${detail.title} paga`
      : `${detail.title} voltou para as contas a pagar`,
    () => update(before),
  );
});

bindForm(form, newBillForm, (data) => {
  const before = bills;
  update([
    ...bills,
    { ...data, id: crypto.randomUUID(), category: "Outros", paid: false },
  ]);
  toast.show(`${data.title} adicionada`, () => update(before));
});
