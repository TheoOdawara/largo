import { expect, test, type BrowserContext } from '@playwright/test';
import { stringFromBase64URL, stringToBase64URL } from '@supabase/ssr';
import { owner, query, setUpOwner, typePassword } from './instance.ts';
import { currentCode, wrongCode } from './totp.ts';

const DAY = 24 * 60 * 60;

test.describe.configure({ mode: 'serial' });

let key: string;
let session: Awaited<ReturnType<BrowserContext['storageState']>>;

test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  key = await setUpOwner(page);
  session = await page.context().storageState();
  await page.close();
});

test('sem sessão, toda tela leva à entrada e a API responde 401', async ({ page, request }) => {
  for (const address of ['/', '/settings', '/nao-existe']) {
    await page.goto(address);
    await expect(page).toHaveURL('/login');
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
  }

  const response = await request.get('/api/nao-existe');
  expect(response.status()).toBe(401);
  expect(await response.json()).toMatchObject({ code: 'unauthorized' });
});

test('o dono entra com a senha e o código, e sai', async ({ page, context }) => {
  await page.goto('/login');

  await typePassword(page, 'outra senha bem longa');
  await expect(page.getByText('E-mail ou senha incorretos.')).toBeVisible();
  await expect(page.getByLabel('E-mail')).toHaveValue(owner.email);

  await typePassword(page);
  const code = page.getByLabel('Código');
  await expect(code).toBeFocused();

  // Só com a senha, as telas continuam fechadas.
  await page.goto('/settings');
  await expect(page).toHaveURL('/login');

  await code.fill(wrongCode(key));
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByText('Código incorreto ou vencido.')).toBeVisible();

  await page.getByRole('button', { name: 'Voltar' }).click();
  await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();

  await typePassword(page);
  await code.fill(currentCode(key));
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page).toHaveURL('/');

  for (const cookie of await context.cookies()) {
    expect(cookie).toMatchObject({ httpOnly: true, sameSite: 'Lax' });
    expect(cookie.expires).toBeGreaterThan(Date.now() / 1_000 + 29.9 * DAY);
    expect(cookie.expires).toBeLessThan(Date.now() / 1_000 + 30.1 * DAY);
  }

  await page.getByRole('link', { name: 'Ajustes' }).click();
  await expect(page.getByText(owner.email)).toBeVisible();
  // O menu já chega marcado do servidor, antes do JavaScript.
  const html = await (await page.request.get('/settings')).text();
  expect(
    html.match(
      /<a [^>]*aria-current="page"[^>]*settings"|<a [^>]*settings"[^>]*aria-current="page"/,
    ),
  ).not.toBeNull();

  const copied = await context.cookies();
  await page.getByRole('button', { name: 'Sair', exact: true }).click();
  await expect(page).toHaveURL('/login');

  // Uma cópia do cookie também deixa de valer.
  await context.addCookies(copied);
  await page.goto('/');
  await expect(page).toHaveURL('/login');
});

test('a sessão renova até 30 dias sem uso e, depois disso, termina no servidor', async ({
  browser,
}) => {
  await query(
    `update auth.sessions set refreshed_at = now() at time zone 'utc' - interval '29 days'`,
  );
  const recent = await browser.newContext({ storageState: withExpiredToken(session) });
  const page = await recent.newPage();
  await page.goto('/');
  await expect(page).toHaveURL('/');
  const renewed = await recent.storageState();
  await recent.close();

  await query(
    `update auth.sessions set refreshed_at = now() at time zone 'utc' - interval '31 days'`,
  );
  const old = await browser.newContext({ storageState: withExpiredToken(renewed) });
  const oldPage = await old.newPage();
  await oldPage.goto('/');
  await expect(oldPage).toHaveURL('/login');
  await old.close();

  expect(await query('select id from auth.sessions')).toEqual([]);
});

/** Faz o token de acesso parecer vencido, como depois de uma hora sem uso. */
function withExpiredToken(state: typeof session): typeof session {
  const cookies = state.cookies.filter(({ name }) => name.startsWith('session'));
  const [cookie] = cookies;
  if (!cookie || cookies.length > 1) throw new Error('A sessão devia caber em um cookie.');

  const stored = JSON.parse(stringFromBase64URL(cookie.value.replace('base64-', ''))) as object;
  const value = `base64-${stringToBase64URL(JSON.stringify({ ...stored, expires_at: 1 }))}`;
  return { ...state, cookies: [{ ...cookie, value }] };
}
