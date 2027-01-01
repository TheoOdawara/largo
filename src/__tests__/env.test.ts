import { expect, test } from 'vitest';
import { variables } from '../env.ts';

const { schema } = variables.DATABASE_URL;

test('DATABASE_URL aceita um endereço do Postgres', () => {
  const url = 'postgresql://postgres:senha@127.0.0.1:54322/postgres';

  expect(schema.parse(url)).toBe(url);
});

test.each([
  ['ausente', undefined],
  ['vazia', ''],
  ['sem ser endereço', 'valor-secreto'],
  ['de outro serviço', 'https://valor-secreto.supabase.co'],
])('DATABASE_URL %s é recusada sem mostrar o valor', (_case, value) => {
  const result = schema.safeParse(value);

  expect(result.success).toBe(false);
  expect(JSON.stringify(result.error?.issues)).not.toContain('valor-secreto');
});
