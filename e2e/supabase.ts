import { execFile } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';

/**
 * O Supabase só dos testes do login, em outras portas. Os endereços são fixos e locais, e nunca
 * vêm do .env, porque os testes apagam a conta do dono.
 */
export const SUPABASE_URL = 'http://127.0.0.1:55321';
export const DATABASE_URL = 'postgresql://postgres:postgres@127.0.0.1:55322/postgres';
export const SETUP_CODE = 'codigo-de-instalacao-dos-testes-e2e';

const WORKDIR = 'node_modules/.cache/largo-e2e';

/** O login precisa só do banco, do Auth e da porta de entrada da API. */
const UNUSED =
  'studio,postgres-meta,edge-runtime,storage-api,realtime,mailpit,logflare,vector,imgproxy,postgrest,supavisor';

const supabase = async (...args: string[]) => {
  const command = ['exec', 'supabase', ...args, '--workdir', WORKDIR];
  const { stdout } = await promisify(execFile)('pnpm', command);
  return stdout;
};

/** Liga o Supabase dos testes, com as regras de supabase/config.jsonc, e devolve a chave secreta. */
export async function startSupabase(): Promise<string> {
  await writeConfig();
  await supabase('start', '--exclude', UNUSED);

  const settings = await supabase('status', '--output', 'env');
  const key = /^SECRET_KEY="?([^"\n]+)/m.exec(settings)?.[1];
  if (!key) throw new Error('O Supabase dos testes não informou a chave secreta.');
  return key;
}

/** Desliga o Supabase dos testes e apaga os dados dele. */
export async function stopSupabase() {
  await supabase('stop', '--no-backup');
  await rm(WORKDIR, { recursive: true, force: true });
}

async function writeConfig() {
  await rm(WORKDIR, { recursive: true, force: true });
  await mkdir(`${WORKDIR}/supabase`, { recursive: true });

  let config = await readFile('supabase/config.jsonc', 'utf8');
  for (const [before, after] of [
    ['"project_id": "largo"', '"project_id": "largo-e2e"'],
    ['"api": { "enabled": false }', '"api": { "enabled": false, "port": 55321 }'],
    ['"db": {', '"db": { "port": 55322, "shadow_port": 55320,'],
  ] as const) {
    if (!config.includes(before)) throw new Error(`supabase/config.jsonc não tem mais ${before}`);
    config = config.replace(before, after);
  }
  await writeFile(`${WORKDIR}/supabase/config.jsonc`, config);
}
