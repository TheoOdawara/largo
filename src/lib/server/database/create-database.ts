import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { rootCause } from '#lib/server/errors/problem.ts';

/** O Drizzle ligado a um banco, com a própria lista de conexões. */
export type Database = ReturnType<typeof createDatabase>;

/** Liga o Drizzle ao banco do endereço. O app e os testes usam a mesma configuração. */
export function createDatabase(url: string) {
  const pool = new Pool({
    connectionString: url,
    max: 5,
    idleTimeoutMillis: 5_000,
    connectionTimeoutMillis: 3_000,
    // Uma consulta presa devolve a conexão.
    query_timeout: 10_000,
  });

  // Sem isto, o processo cai quando o banco encerra uma conexão parada.
  pool.on('error', (error) => console.error(`Conexão com o banco perdida: ${rootCause(error)}`));

  return drizzle({ client: pool });
}
