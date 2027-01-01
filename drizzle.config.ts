import { defineConfig } from 'drizzle-kit';
import { variables } from './src/env.ts';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/lib/server/database/tables.ts',
  out: './drizzle',
  dbCredentials: { url: variables.DATABASE_URL.schema.parse(process.env.DATABASE_URL) },
});
