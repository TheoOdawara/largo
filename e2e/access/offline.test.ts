import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { expect, test, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { owner, setUpOwner } from './instance.ts';

const OFFLINE_SCREEN = 'Conecte-se à internet para entrar.';
const SERVICE_WORKER = '.svelte-kit/output/client/service-worker.js';

test.describe.configure({ mode: 'serial' });
test.use({ serviceWorkers: 'allow' });

let session: Awaited<ReturnType<BrowserContext['storageState']>>;
let context: BrowserContext;
let page: Page;

/** Cada teste abre um aparelho novo, já com a sessão do dono e com as telas guardadas. */
test.beforeEach(async ({ browser }) => {
  session = await openOwnerSession(browser);
  ({ context, page } = await openDevice(browser));
});

test.afterEach(() => context.close());

async function openOwnerSession(browser: Browser) {
  const setup = await browser.newContext();
  await setUpOwner(await setup.newPage());
  const state = await setup.storageState();
  await setup.close();
  return state;
}

async function openDevice(browser: Browser) {
  const device = await browser.newContext({ storageState: session });
  const screen = await device.newPage();
  await screen.goto('/');
  await expect.poll(() => countCopies(screen)).toBe(4);
  return { context: device, page: screen };
}

/** As duas telas, cada uma com a página e os dados. */
const countCopies = (screen: Page) =>
  screen.evaluate(async () =>
    (await caches.has('screens')) ? (await (await caches.open('screens')).keys()).length : 0,
  );

/** Deixa as cópias com 31 dias. */
const ageCopies = (screen: Page) =>
  screen.evaluate(async () => {
    const cache = await caches.open('screens');
    for (const request of await cache.keys()) {
      const copy = await cache.match(request);
      const headers = new Headers(copy?.headers);
      headers.set('date', new Date(Date.now() - 31 * 24 * 60 * 60 * 1_000).toUTCString());
      await cache.put(request, new Response(await copy?.text(), { headers }));
    }
  });

const offlineLine = (screen: Page) => screen.getByText('Sem conexão.', { exact: true });

test('sem internet, "Hoje" e "Ajustes" abrem com a data do aparelho e os botões desabilitados', async () => {
  await context.setOffline(true);
  await page.clock.setFixedTime(new Date(2027, 2, 10, 12));
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Quarta, 10 de março' })).toBeVisible();
  await expect(offlineLine(page)).toBeVisible();

  const buttons = page.getByRole('main').getByRole('button', { name: /^(Trocar|Sair)/ });
  await page.getByRole('link', { name: 'Ajustes' }).click();
  for (const open of [() => Promise.resolve(), () => page.reload()]) {
    await open();
    await expect(page.getByText(owner.email)).toBeVisible();
    await expect(offlineLine(page)).toBeVisible();
    await expect(buttons).toHaveCount(4);
    for (const button of await buttons.all()) await expect(button).toBeDisabled();
  }

  // Na volta da internet, a tela se atualiza sozinha.
  await context.setOffline(false);
  await expect(offlineLine(page)).toBeHidden();
  for (const button of await buttons.all()) await expect(button).toBeEnabled();
});

test('a cópia não abre depois de 30 dias sem contato com o servidor', async () => {
  await ageCopies(page);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText(OFFLINE_SCREEN)).toBeVisible();
});

test('pelo menu, a cópia vencida leva à tela sem conexão, que sai sozinha quando a internet volta', async () => {
  await ageCopies(page);
  await context.setOffline(true);
  await page.getByRole('link', { name: 'Ajustes' }).click();
  await expect(page.getByText(OFFLINE_SCREEN)).toBeVisible();

  await context.setOffline(false);
  await expect(page.getByText('Nada por aqui ainda')).toBeVisible();
});

test('com o servidor sem responder, a cópia abre em 8 segundos', async () => {
  await context.route('/settings', () => new Promise(() => undefined));
  const start = Date.now();
  await page.goto('/settings');
  await expect(offlineLine(page)).toBeVisible();
  expect(Date.now() - start).toBeGreaterThan(7_500);
});

test('"Sair" apaga as cópias, e a entrada não é guardada no lugar delas', async () => {
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Sair', exact: true }).click();
  await expect(page).toHaveURL('/login');
  await expect.poll(() => countCopies(page)).toBe(0);

  await page.goto('/');
  await expect(page).toHaveURL('/login');
  expect(await countCopies(page)).toBe(0);

  await context.setOffline(true);
  for (const address of ['/', '/settings', '/login']) {
    await page.goto(address);
    await expect(page.getByText(OFFLINE_SCREEN)).toBeVisible();
  }
});

test('"Sair de todos" apaga as cópias do outro aparelho quando ele volta a ter internet', async ({
  browser,
}) => {
  const other = await openDevice(browser);
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Sair de todos' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Sair de todos' }).click();
  await expect(page).toHaveURL('/login');

  expect(await countCopies(other.page)).toBe(4);
  await other.page.goto('/');
  await expect(other.page).toHaveURL('/login');
  await expect.poll(() => countCopies(other.page)).toBe(0);
  await other.context.close();
});

test('um envio sem internet avisa e mantém o que foi digitado', async () => {
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Trocar a senha' }).click();
  const dialog = page.getByRole('dialog', { name: 'Trocar a senha' });
  await dialog.getByLabel('Senha atual').fill(owner.password);
  await dialog.getByLabel('Senha nova').fill('outra senha bem longa');

  await context.setOffline(true);
  await dialog.getByRole('button', { name: 'Trocar' }).click();
  await expect(
    dialog.getByText('Sem conexão. Tente de novo quando a internet voltar.'),
  ).toBeVisible();
  await expect(dialog.getByLabel('Senha atual')).toHaveValue(owner.password);
});

test('uma versão nova avisa, e a página só recarrega em "Atualizar"', async () => {
  const original = await readFile(SERVICE_WORKER);
  await page.evaluate(() => document.body.setAttribute('data-before', ''));

  try {
    // Para o navegador, qualquer diferença no arquivo é uma versão nova.
    await appendFile(SERVICE_WORKER, '\n// versão nova');
    await page.evaluate(async () => {
      await (await navigator.serviceWorker.ready).update();
    });
    await expect(page.getByText('Há uma versão nova do LARGO.')).toBeVisible();
    await expect(page.locator('body[data-before]')).toBeAttached();

    await page.getByRole('button', { name: 'Atualizar' }).click();
    await expect(page.locator('body[data-before]')).toHaveCount(0);
    await expect(page.getByText('Nada por aqui ainda')).toBeVisible();
    await expect(page.getByText('Há uma versão nova do LARGO.')).toBeHidden();
  } finally {
    await writeFile(SERVICE_WORKER, original);
  }

  await context.setOffline(true);
  await page.goto('/settings');
  await expect(page.getByText(owner.email)).toBeVisible();
});
