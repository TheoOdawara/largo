import { find, template } from "../../dom";
import markup from "./app-toast.html" with { type: "text" };

const view = template(markup);
const VISIBLE_MS = 6000;

/** Aviso no topo da tela, com desfazer. Não some enquanto a pessoa está nele. */
export class AppToast extends HTMLElement {
  #timer: ReturnType<typeof setTimeout> | undefined;
  #undo: (() => void) | undefined;

  connectedCallback(): void {
    if (this.childElementCount > 0) return;
    this.popover = "manual";
    this.append(view.content.cloneNode(true));
    find(this, "button", HTMLButtonElement).addEventListener("click", () => {
      this.hidePopover();
      this.#undo?.();
    });
    for (const type of ["pointerenter", "focusin"])
      this.addEventListener(type, () => clearTimeout(this.#timer));
    for (const type of ["pointerleave", "focusout"])
      this.addEventListener(type, () => this.#wait());
  }

  disconnectedCallback(): void {
    clearTimeout(this.#timer);
  }

  show(message: string, undo: () => void): void {
    this.#undo = undo;
    this.showPopover();
    find(this, "p", HTMLElement).textContent = message;
    this.#wait();
  }

  #wait(): void {
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.hidePopover(), VISIBLE_MS);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "app-toast": AppToast;
  }
}

customElements.define("app-toast", AppToast);
