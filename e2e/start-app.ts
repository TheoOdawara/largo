import { spawn } from 'node:child_process';
import { DATABASE_URL, SETUP_CODE, startSupabase, SUPABASE_URL } from './supabase.ts';

// Liga o Supabase dos testes e, com ele no ar, o build de produção. O Playwright chama este arquivo.
const SUPABASE_SECRET_KEY = await startSupabase();

const app = spawn('pnpm', ['preview'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    DATABASE_URL,
    SUPABASE_URL,
    SUPABASE_SECRET_KEY,
    SETUP_CODE,
    COMPONENTS_PAGE: 'true',
  },
});
app.on('exit', (code) => process.exit(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => app.kill(signal));
