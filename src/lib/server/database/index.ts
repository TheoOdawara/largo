import { attachDatabasePool } from '@vercel/functions';
import { DATABASE_URL } from '$app/env/private';
import { createDatabase } from './create-database.ts';

/** O banco do app. */
export const db = createDatabase(DATABASE_URL);

// Fecha as conexões paradas antes de a Vercel suspender a função.
attachDatabasePool(db.$client);
