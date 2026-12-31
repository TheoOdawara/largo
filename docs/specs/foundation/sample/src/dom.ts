/** Busca um elemento que o HTML do componente garante; se faltar, o erro diz qual. */
export function find<T extends Element>(
  root: ParentNode,
  selector: string,
  type: new () => T,
): T {
  const element = root.querySelector(selector);
  if (element instanceof type) return element;
  throw new Error(`O HTML não tem "${selector}" do tipo ${type.name}.`);
}

/** Transforma o HTML do próprio projeto em um modelo, lido uma vez e copiado a cada uso. */
export function template(markup: string): HTMLTemplateElement {
  const element = document.createElement("template");
  element.innerHTML = markup;
  return element;
}
