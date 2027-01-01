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
  COMPONENTS_PAGE: {
    description: 'Mostra a página /components fora do pnpm dev. Fica ligada só nos testes.',
    schema: z.stringbool({ error: 'É inválida. Use true ou false.' }).default(false),
  },
});
