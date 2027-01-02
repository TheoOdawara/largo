/** O evento do Chrome que abre a janela de instalação. O TypeScript ainda não o conhece. */
type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

class Install {
  /** Abre a janela de instalação. Só existe onde o navegador deixa o site abri-la. */
  prompt = $state.raw<() => Promise<unknown>>();
}

export const install = new Install();

/** Guarda o evento, que chega uma vez e em qualquer tela. Devolve a função que para de escutar. */
export function catchInstallPrompt() {
  const listeners = new AbortController();
  addEventListener(
    'beforeinstallprompt',
    (event) => {
      event.preventDefault();
      install.prompt = () => (event as InstallPromptEvent).prompt();
    },
    { signal: listeners.signal },
  );
  return () => listeners.abort();
}
