import { expect, test } from '@playwright/test';
import { createAccount, owner, query, removeOwner, typePassword } from './instance.ts';
import { currentCode, wrongCode } from './totp.ts';

test.beforeEach(removeOwner);

test('o dono faz o primeiro acesso, e depois dele só existe a entrada', async ({
  page,
  browser,
}) => {
  await page.goto('/');
  await expect(page).toHaveURL('/setup');

  const key = await createAccount(page);
  const qrCode = page.getByRole('img', { name: 'QR code do autenticador' });
  const drawn = await qrCode.innerHTML();

  // Um código errado mantém o mesmo QR code, que a pessoa já pode ter lido.
  await page.getByLabel('Código que apareceu').fill(wrongCode(key));
  await page.getByRole('button', { name: 'Concluir' }).click();
  await expect(page.getByText('Código incorreto ou vencido.')).toBeVisible();
  expect(await qrCode.innerHTML()).toBe(drawn);

  await page.getByLabel('Código que apareceu').fill(currentCode(key));
  await page.getByRole('button', { name: 'Concluir' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByText('Nada por aqui ainda')).toBeVisible();

  const stranger = await browser.newPage();
  await stranger.goto('/setup');
  await expect(stranger).toHaveURL('/login');
  await stranger.close();
});

test('um código de instalação errado não cria conta', async ({ page }) => {
  await page.goto('/setup');
  await page.getByLabel('Código de instalação').fill('outro codigo de instalacao qualquer');
  await typePassword(page);

  await expect(page.getByText('Código de instalação incorreto.')).toBeVisible();
  await expect(page.getByLabel('E-mail')).toHaveValue(owner.email);
  expect(await query('select id from auth.users')).toEqual([]);
});

test('o primeiro acesso pela metade recomeça do código de instalação', async ({
  page,
  browser,
}) => {
  // A entrada já estava aberta em outro aparelho quando a conta ainda tinha dono.
  await createAccount(page);

  const stranger = await browser.newPage();
  await stranger.goto('/login');
  await expect(stranger).toHaveURL('/setup');
  const response = await stranger.request.post('/login?/password', {
    form: { email: owner.email, password: owner.password },
    headers: { origin: new URL(stranger.url()).origin, accept: 'text/html' },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  expect(response.headers().location).toBe('/setup');
  expect(response.headers()['set-cookie']).toBeUndefined();
  await stranger.close();

  await page.reload();
  await expect(page.getByLabel('Código de instalação')).toBeVisible();

  // Recomeçar troca a conta incompleta.
  await createAccount(page);
  expect(await query('select id from auth.users')).toHaveLength(1);
});
