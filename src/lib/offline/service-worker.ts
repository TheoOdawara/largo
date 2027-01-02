/// <reference lib="WebWorker" />
import { clientsClaim, type WorkboxPlugin } from '@vite-pwa/workbox-swkit/core';
import {
  cleanupOutdatedCaches,
  matchPrecache,
  precacheAndRoute,
} from '@vite-pwa/workbox-swkit/precaching';
import { NavigationRoute, registerRoute } from '@vite-pwa/workbox-swkit/routing';
import { NetworkFirst } from '@vite-pwa/workbox-swkit/strategies';
import type { PageMessage, WorkerMessage } from './messages.ts';
import { dataAddress, isUsable, offlineScreens, readAnswer, signedOutScreens } from './screens.ts';

declare const self: ServiceWorkerGlobalScope;

/** As cópias das telas de quem entrou. Os arquivos do app ficam em outro cache, o do Workbox. */
const CACHE = 'screens';

/** O servidor espera até 5 segundos pelo login, e a resposta dele precisa chegar antes da cópia. */
const TIMEOUT_SECONDS = 8;

/** Muda quando as cópias são apagadas, para um pedido anterior não guardar nada depois. */
let erasures = 0;

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();
clientsClaim();

self.addEventListener('message', (event) => {
  const { type } = event.data as PageMessage;
  if (type === 'SKIP_WAITING') void self.skipWaiting();
  if (type === 'STORE_SCREENS') event.waitUntil(storeScreens());
});

// As cópias apontam para os arquivos da versão anterior, que somem quando esta assume.
self.addEventListener('install', (event) => {
  event.waitUntil(caches.has(CACHE).then((stored) => (stored ? storeScreens() : undefined)));
});

/** Guarda as telas como estão agora no servidor. Sem internet ou sem sessão, não muda nada. */
async function storeScreens() {
  const addresses = offlineScreens.flatMap((screen) => [screen, dataAddress(screen)]);
  await Promise.allSettled(addresses.map(store));
}

async function store(address: string) {
  const before = erasures;
  const response = await fetch(address, { redirect: 'manual' });
  if (!(await isWholeScreen(response)) || before !== erasures) return;

  const cache = await caches.open(CACHE);
  await cache.put(address, response);
}

async function eraseScreens() {
  erasures += 1;
  await caches.delete(CACHE);
}

/** O Workbox guardaria também um redirecionamento, e a tela abriria na entrada. */
async function isWholeScreen(response: Response) {
  if (response.status !== 200) return false;
  if (!isJson(response)) return true;
  return readAnswer(await response.clone().text()) === 'screen';
}

async function eraseIfSignedOut(response: Response) {
  if (isJson(response) && readAnswer(await response.clone().text()) === 'signed-out') {
    await eraseScreens();
  }
}

function isJson(response: Response) {
  return response.headers.get('content-type')?.includes('json') ?? false;
}

const copies: WorkboxPlugin = {
  // A busca do endereço não muda a tela.
  cacheKeyWillBeUsed: ({ request }) => Promise.resolve(new URL(request.url).pathname),
  cacheWillUpdate: async ({ response }) => ((await isWholeScreen(response)) ? response : null),
  cachedResponseWillBeUsed: ({ cachedResponse }) => {
    const usable = isUsable(cachedResponse?.headers.get('date') ?? null, new Date());
    return Promise.resolve(usable ? cachedResponse : null);
  },
};

const options = {
  cacheName: CACHE,
  networkTimeoutSeconds: TIMEOUT_SECONDS,
  matchOptions: { ignoreVary: true },
};

const pages = new NetworkFirst({
  ...options,
  plugins: [
    copies,
    {
      cachedResponseWillBeUsed: async ({ cachedResponse }) =>
        cachedResponse ? markAsCopy(cachedResponse) : null,
      handlerDidError: openOfflineScreen,
    },
  ],
});

/** A página lê a marca ao abrir, porque ainda não existe para receber uma mensagem. */
async function markAsCopy(response: Response) {
  const html = await response.text();
  const headers = new Headers(response.headers);
  // O texto já está descompactado.
  headers.delete('content-encoding');
  headers.delete('content-length');
  return new Response(html.replace('<html', '<html data-copy'), { headers });
}

async function openOfflineScreen() {
  return (await matchPrecache('/offline')) ?? Response.error();
}

const data = new NetworkFirst({
  ...options,
  plugins: [
    copies,
    {
      fetchDidSucceed: async ({ response, event }) => {
        await eraseIfSignedOut(response);
        await tellPage(event, 'FROM_SERVER');
        return response;
      },
      cachedResponseWillBeUsed: async ({ cachedResponse, event }) => {
        if (cachedResponse) await tellPage(event, 'FROM_COPY');
        return cachedResponse;
      },
      // A página guardada acompanha os dados, como a data de um autenticador recém-trocado.
      cacheDidUpdate: async ({ request }) => {
        const { pathname } = new URL(request.url);
        const screen = offlineScreens.find((address) => dataAddress(address) === pathname);
        if (screen) await store(screen);
      },
      // Sem cópia, o SvelteKit mostraria a página de erro.
      handlerDidError: () =>
        Promise.resolve(Response.json({ type: 'redirect', location: '/offline' })),
    },
  ],
});

async function tellPage(event: ExtendableEvent, type: WorkerMessage['type']) {
  const page = await self.clients.get((event as FetchEvent).clientId);
  page?.postMessage({ type } satisfies WorkerMessage);
}

registerRoute(
  ({ request, url }) => request.mode === 'navigate' && offlineScreens.includes(url.pathname),
  pages,
);

registerRoute(
  new NavigationRoute(async ({ request, url, event }) => {
    try {
      const response = await fetch(request);
      if (response.status === 200 && signedOutScreens.includes(url.pathname)) {
        event.waitUntil(eraseScreens());
      }
      return response;
    } catch {
      return openOfflineScreen();
    }
  }),
);

registerRoute(
  ({ url, sameOrigin }) =>
    sameOrigin && offlineScreens.some((screen) => dataAddress(screen) === url.pathname),
  data,
);

// "Sair" e qualquer envio depois do fim da sessão respondem com o caminho da entrada.
registerRoute(
  ({ request, sameOrigin }) => sameOrigin && request.headers.has('x-sveltekit-action'),
  async ({ request }) => {
    const response = await fetch(request);
    await eraseIfSignedOut(response);
    return response;
  },
  'POST',
);

// Entre a instalação de uma versão e a troca, a tela guardada já pede os arquivos da nova.
registerRoute(
  ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/_app/immutable/'),
  async ({ request }) => (await caches.match(request)) ?? fetch(request),
);
