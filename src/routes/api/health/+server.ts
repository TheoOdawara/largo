import { db } from '#lib/server/database/index.ts';
import { checkDatabase } from '#lib/server/database/health.ts';

export async function GET() {
  await checkDatabase(db);
  return Response.json({ status: 'ok' });
}
