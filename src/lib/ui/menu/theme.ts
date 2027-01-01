type Theme = 'light' | 'dark';

/** O script de app.html lê a mesma chave antes de a página aparecer. */
const STORAGE_KEY = 'theme';

/** Troca entre claro e escuro. Chegar ao tema do sistema apaga a escolha, e o app volta a segui-lo. */
export function toggleTheme() {
  const root = document.documentElement;
  const system: Theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const current = root.dataset.theme ?? system;
  const next: Theme = current === 'dark' ? 'light' : 'dark';

  if (next === system) {
    delete root.dataset.theme;
    localStorage.removeItem(STORAGE_KEY);
  } else {
    root.dataset.theme = next;
    localStorage.setItem(STORAGE_KEY, next);
  }
}
