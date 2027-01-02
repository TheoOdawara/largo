import { expect, test, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { owner, query, setUpOwner, signIn } from './instance.ts';
import { currentCode, wrongCode } from './totp.ts';

const NEW_PASSWORD = 'outra senha bem longa';

let key: string;
let other: BrowserContext;

/** O dono fica com a sessão aberta em dois aparelhos, e o teste usa o `page`. */
test.beforeEach(async ({ page, browser }) => {
  key = await setUpOwner(page);
  other = await openSession(browser, owner.password, key);
  await page.goto('/settings');
});

test.afterEach(() => other.close());

async function openSession(browser: Browser, password: string, authenticatorKey: string) {
  const context = await browser.newContext();
  await signIn(await context.newPage(), password, authenticatorKey);
  return context;
}

async function expectSignedOut(context: BrowserContext) {
  const page = await context.newPage();
  await page.goto('/settings');
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
}

async function expectSignedIn(page: Page) {
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Ajustes' })).toBeVisible();
}

/** Passa pela senha e devolve a chave do autenticador novo. */
async function startAuthenticatorChange(page: Page): Promise<string> {
  await page.getByRole('button', { name: 'Trocar o autenticador' }).click();
  await page.getByRole('textbox', { name: 'Senha' }).fill(owner.password);
  await page.getByRole('button', { name: 'Continuar' }).click();

  await expect(page.getByRole('img', { name: 'QR code do autenticador' })).toBeVisible();
  const uri = new URL(await page.locator('input[name=uri]').inputValue());
  // A data separa o novo do antigo no aplicativo.
  expect(decodeURIComponent(uri.pathname)).toMatch(
    /^\/LARGO:dono@exemplo\.com \(\d{2}\/\d{2}\/\d{4}\)$/,
  );
  return uri.searchParams.get('secret') ?? '';
}

test('o dono troca a senha, e o outro aparelho sai', async ({ page, browser }) => {
  const opener = page.getByRole('button', { name: 'Trocar a senha' });
  const dialog = page.getByRole('dialog', { name: 'Trocar a senha' });
  const current = dialog.getByLabel('Senha atual');
  const next = dialog.getByLabel('Senha nova');
  const submit = dialog.getByRole('button', { name: 'Trocar' });

  await opener.click();
  await current.fill('uma senha errada');
  await next.fill(NEW_PASSWORD);
  await submit.click();
  await expect(dialog.getByText('Senha atual incorreta.')).toBeVisible();

  await current.fill(owner.password);
  await next.fill(owner.password);
  await submit.click();
  await expect(dialog.getByText('A senha nova precisa ser diferente da atual.')).toBeVisible();

  // Fechar apaga o que foi digitado e os erros.
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(dialog).toBeHidden();
  await opener.press('Enter');
  await expect(current).toHaveValue('');
  await expect(dialog.getByText('A senha nova precisa ser diferente da atual.')).toBeHidden();

  await current.fill(owner.password);
  await next.fill(NEW_PASSWORD);
  await submit.click();
  await expect(page.getByText('Senha trocada.')).toBeVisible();
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  await expectSignedIn(page);
  await expectSignedOut(other);
  await (await openSession(browser, NEW_PASSWORD, key)).close();
});

test('o dono troca o autenticador, e o outro aparelho sai', async ({ page, browser }) => {
  const dialog = page.getByRole('dialog', { name: 'Trocar o autenticador' });

  await page.getByRole('button', { name: 'Trocar o autenticador' }).click();
  await dialog.getByLabel('Senha').fill('uma senha errada');
  await dialog.getByRole('button', { name: 'Continuar' }).click();
  await expect(dialog.getByText('Senha incorreta.')).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(dialog).toBeHidden();

  // Quem desiste antes do código continua com o antigo.
  await startAuthenticatorChange(page);
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('input[name=uri]')).toHaveCount(0);
  // Ficam as dos dois aparelhos, sem a que o servidor abriu para conferir a senha.
  expect(await query('select id from auth.sessions')).toHaveLength(2);
  await (await openSession(browser, owner.password, key)).close();

  const newKey = await startAuthenticatorChange(page);
  const code = dialog.getByLabel('Código que apareceu');
  await expect(code).toBeFocused();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();

  const drawn = await dialog.getByRole('img').innerHTML();
  await code.fill(wrongCode(newKey));
  await dialog.getByRole('button', { name: 'Concluir' }).click();
  await expect(dialog.getByText('Código incorreto ou vencido.')).toBeVisible();
  expect(await dialog.getByRole('img').innerHTML()).toBe(drawn);

  await code.fill(currentCode(newKey));
  await dialog.getByRole('button', { name: 'Concluir' }).click();
  await expect(page.getByText('Autenticador trocado.')).toBeVisible();
  await expect(dialog).toBeHidden();

  await expectSignedIn(page);
  await expectSignedOut(other);
  expect(await query('select id from auth.mfa_factors')).toHaveLength(1);
  await (await openSession(browser, owner.password, newKey)).close();
});

test('com a troca interrompida depois do código, a entrada pede o autenticador novo', async ({
  page,
  browser,
}) => {
  const newKey = await startAuthenticatorChange(page);
  // O estado que uma queda do Supabase deixaria: os dois confirmados.
  await query(`update auth.mfa_factors set status = 'verified'`);

  await (await openSession(browser, owner.password, newKey)).close();

  // "Concluir" de novo termina a troca.
  await page.getByLabel('Código que apareceu').fill(currentCode(newKey));
  await page.getByRole('button', { name: 'Concluir' }).click();
  await expect(page.getByText('Autenticador trocado.')).toBeVisible();
  expect(await query('select id from auth.mfa_factors')).toHaveLength(1);
});

test('"Sair de todos" encerra a sessão dos dois aparelhos', async ({ page }) => {
  await page.getByRole('button', { name: 'Sair de todos' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Sair de todos' }).click();

  await expect(page).toHaveURL('/login');
  await expectSignedOut(other);
});
