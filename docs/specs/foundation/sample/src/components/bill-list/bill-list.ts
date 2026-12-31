import { find, template } from "../../dom";
import { formatDays, formatMoney } from "../../format";
import markup from "./bill-list.html" with { type: "text" };
import { type Bill, daysUntil, GROUPS, groupOf, total } from "./bill";

const view = template(markup);

/** Lista de contas por vencimento. Avisa com `bill-toggle` e quem a usa decide o que gravar. */
export class BillList extends HTMLElement {
  readonly #rows = new Map<string, HTMLLIElement>();
  #bills: readonly Bill[] = [];
  #today = "";

  connectedCallback(): void {
    if (this.childElementCount > 0) return;
    this.append(view.content.cloneNode(true));
    this.addEventListener("change", (event) => this.#toggle(event));
  }

  show(bills: readonly Bill[], today: string): void {
    this.#bills = bills;
    this.#today = today;
    const ids = new Set(bills.map((bill) => bill.id));
    for (const [id, row] of this.#rows) {
      if (ids.has(id)) continue;
      row.remove();
      this.#rows.delete(id);
    }
    for (const group of GROUPS) this.#showGroup(group);
    this.#fill(
      find(this, "[data-total]", HTMLDataElement),
      total(bills.filter((bill) => !bill.paid)),
    );
  }

  #showGroup(group: (typeof GROUPS)[number]): void {
    const section = find(this, `[data-group="${group}"]`, HTMLElement);
    const list = find(section, "ul", HTMLUListElement);
    const bills = this.#bills
      .filter((bill) => groupOf(bill, this.#today) === group)
      .toSorted((a, b) => a.due.localeCompare(b.due));

    this.#fill(find(section, "header data", HTMLDataElement), total(bills));
    for (const [index, bill] of bills.entries()) {
      const row = this.#row(bill);
      if (list.children[index] !== row)
        place(list, row, list.children[index] ?? null);
    }
  }

  /** A linha de uma conta é sempre o mesmo elemento: o foco e a animação a acompanham. */
  #row(bill: Bill): HTMLLIElement {
    let row = this.#rows.get(bill.id);
    if (!row) {
      const copy = find(
        this,
        "template",
        HTMLTemplateElement,
      ).content.cloneNode(true) as DocumentFragment;
      row = find(copy, "li", HTMLLIElement);
      this.#rows.set(bill.id, row);
    }
    const check = find(row, "input", HTMLInputElement);
    check.value = bill.id;
    check.checked = bill.paid;
    check.ariaLabel = `${bill.title}, paga`;

    find(row, "strong", HTMLElement).textContent = bill.title;
    find(row, "span", HTMLElement).textContent = bill.category;
    this.#fill(find(row, "data", HTMLDataElement), bill.cents);

    const time = find(row, "time", HTMLTimeElement);
    time.dateTime = bill.due;
    time.textContent = formatDays(daysUntil(bill.due, this.#today));
    return row;
  }

  #fill(element: HTMLDataElement, cents: number): void {
    element.value = String(cents);
    element.textContent = formatMoney(cents);
  }

  #toggle({ target }: Event): void {
    if (!(target instanceof HTMLInputElement)) return;
    const bill = this.#bills.find(({ id }) => id === target.value);
    if (!bill) return;
    const detail: Bill = { ...bill, paid: target.checked };
    this.dispatchEvent(
      new CustomEvent("bill-toggle", { detail, bubbles: true }),
    );
  }
}

/** Muda a linha de lugar sem perder o foco. `moveBefore` já faz isso onde existe. */
function place(
  list: HTMLUListElement,
  row: HTMLLIElement,
  before: Element | null,
): void {
  if (row.isConnected && "moveBefore" in list) {
    list.moveBefore(row, before);
    return;
  }
  const focused = row.contains(document.activeElement)
    ? document.activeElement
    : null;
  list.insertBefore(row, before);
  if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
}

declare global {
  interface HTMLElementTagNameMap {
    "bill-list": BillList;
  }
  interface HTMLElementEventMap {
    "bill-toggle": CustomEvent<Bill>;
  }
}

customElements.define("bill-list", BillList);
