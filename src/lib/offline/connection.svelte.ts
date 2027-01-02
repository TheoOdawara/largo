import { online } from 'svelte/reactivity/window';
import { refreshAll } from '$app/navigation';
import type { PageMessage, WorkerMessage } from './messages.ts';

const RETRY_INTERVAL = 30_000;

/** Se o app está sem internet. O aparelho pode dizer que há rede quando nada chega ao servidor. */
class Connection {
  /** A tela aberta é uma cópia guardada. */
  isCopy = $state(false);
  /** O servidor não conhece a conexão, e a página começa igual à que ele mandou. */
  watching = $state(false);
  offline = $derived(this.watching && (this.isCopy || online.current === false));
}

export const connection = new Connection();

/**
 * Acompanha a conexão nas telas de quem entrou, guarda as cópias delas e as atualiza quando a
 * internet volta. Devolve a função que para de acompanhar.
 */
export function watchConnection() {
  connection.watching = true;
  connection.isCopy = 'copy' in document.documentElement.dataset;

  const { serviceWorker } = navigator;
  void serviceWorker?.ready.then(({ active }) => {
    active?.postMessage({ type: 'STORE_SCREENS' } satisfies PageMessage);
  });

  const listeners = new AbortController();
  const { signal } = listeners;
  // Sem o service worker, um pedido que falha trocaria a tela pela de erro.
  const refresh = () => void (serviceWorker?.controller && refreshAll());

  addEventListener('online', refresh, { signal });
  const retries = setInterval(() => connection.isCopy && refresh(), RETRY_INTERVAL);
  serviceWorker?.addEventListener(
    'message',
    ({ data }: MessageEvent<WorkerMessage>) => {
      if (data.type === 'FROM_COPY') connection.isCopy = true;
      if (data.type === 'FROM_SERVER') {
        // A resposta pode ter chegado depois do prazo, com a cópia já na tela.
        if (connection.isCopy) refresh();
        connection.isCopy = false;
      }
    },
    { signal },
  );

  return () => {
    listeners.abort();
    clearInterval(retries);
    connection.watching = false;
  };
}
