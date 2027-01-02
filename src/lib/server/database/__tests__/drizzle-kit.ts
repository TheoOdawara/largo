import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

/** Roda o mesmo drizzle-kit da publicação, no banco indicado. */
export async function drizzleKit(databaseUrl: string, ...args: string[]) {
  const { stdout } = await promisify(execFile)('pnpm', ['exec', 'drizzle-kit', ...args], {
    env: { ...process.env, DATABASE_URL: databaseUrl },
  });

  return stdout;
}
