import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

export const variables = defineEnvVars({
  DATABASE_URL: {
    description: 'Endereço do Postgres.',
    schema: z.url({
      protocol: /^postgres(ql)?$/,
      error: 'Falta ou é inválida. Use um endereço postgres:// ou postgresql://.',
    }),
  },
  SUPABASE_URL: {
    description: 'Endereço do projeto no Supabase.',
    schema: z.url({
      protocol: /^https?$/,
      error: 'Falta ou é inválida. Use o endereço http:// ou https:// do projeto.',
    }),
  },
  SUPABASE_SECRET_KEY: {
    description: 'Chave secreta do Supabase. Só ela pode repassar o IP de quem tenta entrar.',
    schema: z
      .string({ error: 'Falta. Use a chave que começa com sb_secret_.' })
      .startsWith('sb_secret_', { error: 'É inválida. Use a chave que começa com sb_secret_.' }),
  },
  SETUP_CODE: {
    description: 'Código de instalação, que o primeiro acesso pede.',
    schema: z
      .string({ error: 'Falta. Use ao menos 32 caracteres.' })
      .min(32, { error: 'É curta. Use ao menos 32 caracteres.' }),
  },
  COMPONENTS_PAGE: {
    description: 'Mostra a página /components fora do pnpm dev. Fica ligada só nos testes.',
    schema: z.stringbool({ error: 'É inválida. Use true ou false.' }).default(false),
  },
});
