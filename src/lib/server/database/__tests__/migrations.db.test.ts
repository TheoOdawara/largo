import { readdir } from 'node:fs/promises';
import { sql } from 'drizzle-orm';
import { expect, inject, onTestFinished, test } from 'vitest';
import { createDatabase } from '../create-database.ts';
import { drizzleKit } from './drizzle-kit.ts';

test('todas as migrações aplicam em um banco vazio', async () => {
  const db = createDatabase(inject('databaseUrl'));
  onTestFinished(() => db.$client.end());

  const { rows } = await db.execute<{ name: string }>(
    sql`select name from drizzle.__drizzle_migrations order by name`,
  );
  const entries = await readdir('drizzle', { withFileTypes: true });
  const migrations = entries.filter((entry) => entry.isDirectory()).map(({ name }) => name);

  expect(rows.map(({ name }) => name)).toEqual(migrations.sort());
});

test('toda mudança nas tabelas tem migração', async () => {
  const output = await drizzleKit(
    inject('databaseUrl'),
    'generate',
    '--explain',
    '--output',
    'json',
  );

  expect(JSON.parse(output)).toMatchObject({ status: 'no_changes' });
});
