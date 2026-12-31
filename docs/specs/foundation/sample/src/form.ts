import type * as z from "zod";

/** Liga um formulário a um esquema: mostra cada erro no seu campo e só entrega dados válidos. */
export function bindForm<S extends z.ZodType>(
  form: HTMLFormElement,
  schema: S,
  save: (data: z.output<S>) => void,
): void {
  const inputs = [...form.querySelectorAll("input")];

  function check() {
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    const errors = new Map(
      result.error?.issues.map((issue) => [issue.path[0], issue.message]),
    );
    return { result, errors };
  }

  function mark(input: HTMLInputElement, message: string | undefined): void {
    const id = `${input.id}-error`;
    input.ariaInvalid = String(message !== undefined);
    if (message) input.setAttribute("aria-describedby", id);
    else input.removeAttribute("aria-describedby");
    const slot = document.getElementById(id);
    if (slot) slot.textContent = message ?? "";
  }

  form.addEventListener("input", ({ target }) => {
    if (target instanceof HTMLInputElement && target.ariaInvalid === "true")
      mark(target, check().errors.get(target.name));
  });

  form.addEventListener("submit", (event) => {
    const { result, errors } = check();
    for (const input of inputs) mark(input, errors.get(input.name));
    if (!result.success) {
      event.preventDefault();
      inputs.find((input) => errors.has(input.name))?.focus();
      return;
    }
    save(result.data);
    form.reset();
  });
}
