import { DrizzleQueryError, sql } from 'drizzle-orm';
import { loadEnv } from 'vite';
import type { TestProject } from 'vitest/node';
import { variables } from '../../../../env.ts';
import { rootCause } from '#lib/server/errors/problem.ts';
import { createDatabase, type Database } from '../create-database.ts';
import { drizzleKit } from './drizzle-kit.ts';

declare module 'vitest' {
  interface ProvidedContext {
    databaseUrl: string;
  }
}

/** Cria o banco largo_test com as migrações aplicadas, e o apaga no fim dos testes. */
export default async function setup(project: TestProject) {
  const { DATABASE_URL } = loadEnv('test', process.cwd(), 'DATABASE_URL');
  const url = new URL(variables.DATABASE_URL.schema.parse(DATABASE_URL));
  const db = createDatabase(url.href);
  url.pathname = 'largo_test';

  async function teardown() {
    await dropTestDatabase(db);
    await db.$client.end();
  }

  await requireSupabase(db);
  // Uma execução interrompida deixa o banco para trás.
  await dropTestDatabase(db);
  await db.execute(sql`create database largo_test`);

  try {
    await drizzleKit(url.href, 'migrate');
  } catch (error) {
    await teardown();
    throw error;
  }

  project.provide('databaseUrl', url.href);
  return teardown;
}

async function requireSupabase(db: Database) {
  try {
    await db.execute(sql`select 1`);
  } catch (error) {
    if (error instanceof DrizzleQueryError && rootCause(error) === 'ECONNREFUSED') {
      throw new Error('O Supabase local está desligado. Rode `pnpm supabase start`.', {
        cause: error,
      });
    }
    throw error;
  }
}

async function dropTestDatabase(db: Database) {
  await db.execute(sql`drop database if exists largo_test with (force)`);
}
