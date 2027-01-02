/** O que a página pede ao service worker. O SKIP_WAITING vem do Workbox, no "Atualizar". */
export type PageMessage = { type: 'STORE_SCREENS' | 'SKIP_WAITING' };

/** O que o service worker conta à página que pediu os dados: se vieram da cópia ou do servidor. */
export type WorkerMessage = { type: 'FROM_COPY' | 'FROM_SERVER' };
