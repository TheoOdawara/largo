import { expect, type Page } from '@playwright/test';
import { Pool } from 'pg';
import { DATABASE_URL, SETUP_CODE } from '../supabase.ts';
import { currentCode } from './totp.ts';

export const owner = { email: 'dono@exemplo.com', password: 'uma senha bem longa' };

/** Faz uma consulta no banco dos testes. */
export async function query<Row extends object>(text: string): Promise<Row[]> {
  const pool = new Pool({ connectionString: DATABASE_URL, max: 1 });
  try {
    return (await pool.query<Row>(text)).rows;
  } finally {
    await pool.end();
  }
}

/** Deixa a instância sem dono. */
export const removeOwner = () => query('delete from auth.users');

/** Preenche o primeiro passo do primeiro acesso e devolve a chave do autenticador. */
export async function createAccount(page: Page): Promise<string> {
  await page.goto(`/setup#${SETUP_CODE}`);
  await expect(page.getByLabel('Código de instalação')).toHaveValue(SETUP_CODE);
  await page.getByLabel('E-mail').fill(owner.email);
  await page.getByLabel('Senha').fill(owner.password);
  await page.getByRole('button', { name: 'Continuar' }).click();

  await expect(page.getByRole('heading', { name: 'Cadastre o autenticador' })).toBeVisible();
  const uri = await page.locator('input[name=uri]').inputValue();
  return new URL(uri).searchParams.get('secret') ?? '';
}

/** Refaz o primeiro acesso do zero, termina em "Hoje" e devolve a chave do autenticador. */
export async function setUpOwner(page: Page): Promise<string> {
  await removeOwner();
  const key = await createAccount(page);
  await page.getByLabel('Código que apareceu').fill(currentCode(key));
  await page.getByRole('button', { name: 'Concluir' }).click();
  await expect(page).toHaveURL('/');
  return key;
}

export async function typePassword(page: Page, password = owner.password) {
  await page.getByLabel('E-mail').fill(owner.email);
  await page.getByLabel('Senha').fill(password);
  await page.getByRole('button', { name: 'Continuar' }).click();
}

/** Entra com a senha e o código, e termina em "Hoje". */
export async function signIn(page: Page, password: string, key: string) {
  await page.goto('/login');
  await typePassword(page, password);
  await page.getByLabel('Código').fill(currentCode(key));
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page).toHaveURL('/');
}
