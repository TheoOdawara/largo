import { setTimeout } from 'node:timers/promises';
import { sql } from 'drizzle-orm';
import type { Database } from './create-database.ts';
import { DatabaseUnavailableError } from './errors.ts';

const TIMEOUT_MS = 3_000;

/** Lança DatabaseUnavailableError se o banco não responder em 3 segundos. */
export async function checkDatabase(db: Database) {
  // Duas em paralelo, porque um driver pode travar só no pooler.
  const queries = Promise.all([db.execute(sql`select 1`), db.execute(sql`select 1`)]);

  try {
    await Promise.race([queries, rejectAfter(TIMEOUT_MS)]);
  } catch (cause) {
    throw new DatabaseUnavailableError({ cause });
  }
}

async function rejectAfter(ms: number) {
  await setTimeout(ms, undefined, { ref: false });
  throw new Error(`sem resposta em ${ms} ms`);
}
