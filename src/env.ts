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
});
