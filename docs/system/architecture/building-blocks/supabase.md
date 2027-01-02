---
covers:
  - .agents/skills/gates/SKILL.md
  - AGENTS.md
  - docs/product/requirements/functional/access.md
  - docs/product/requirements/functional/finance.md
  - docs/product/requirements/non-functional/security.md
  - drizzle/**
  - src/lib/access/server/**
  - src/lib/server/database/**
---

# Supabase

Um projeto do Supabase guarda tudo o que é da instância. Só o [servidor](server.md), a publicação e a
[cópia de segurança](backup.md) o acessam. A API pública que ele cria sobre as tabelas fica desligada.

## Banco

O Postgres guarda os registros, a fila das mensagens (`pgmq`) e o agendador (`pg_cron`).

- O servidor se conecta pelo pooler, em modo transação, com o driver `pg`.
- As credenciais dos conectores são guardadas cifradas, como pede o requisito de
  [credenciais protegidas](../../../product/requirements/non-functional/security.md#nfr-sec-01).
- As tabelas são escritas em TypeScript, com o Drizzle, e cada mudança gera uma migração versionada.
- Os testes usam o `largo_test`, um banco à parte no mesmo Supabase local. Ele é criado no começo da execução e apagado no
  fim, e os dados de desenvolvimento ficam intactos.

## Login

O Supabase Auth guarda a conta do dono e as sessões. O dono entra com senha e o código do aplicativo autenticador.

- O dono cria a conta no primeiro acesso, com o código de instalação. O cadastro do Supabase fica desligado.
- Quem não consegue mais entrar apaga o usuário no painel do Supabase e refaz o primeiro acesso. Os registros não são
  ligados a esse usuário e permanecem.
- O servidor acessa o login pelo `@supabase/ssr`, que guarda a sessão em um cookie que o JavaScript da página não lê.
- O servidor lê duas tabelas internas do Supabase: `auth.sessions`, para o prazo de 30 dias sem uso, e
  `auth.mfa_factors`, para saber se a instância já tem dono.

## Arquivos

O Supabase Storage guarda a foto ou o arquivo original de cada registro, em um bucket privado.

- O arquivo é gravado antes do registro. Se algo falhar entre os dois, sobra um arquivo sem registro, e nunca um
  registro que aponta para um arquivo que não existe.
- Quando o dono exclui o original, o arquivo some e o registro continua, como pede
  [guardar o comprovante](../../../product/requirements/functional/finance.md#fr-fin-16).

## Para mudar com segurança

- As regras do login e do banco ficam em `supabase/config.jsonc`, que vale para o Docker e para a produção. Depois de
  mudar o arquivo, alguém as envia com `pnpm supabase config push`, que mostra a diferença antes de gravar.
- O Supabase pode mudar as tabelas internas do login sem avisar. Os testes de `e2e/access/` acusam a mudança.
- O repasse do IP ao login não existe nesse arquivo. Ele é ligado no painel, em Authentication > Rate Limits.
- Consultas em paralelo são testadas pelo pooler, e não só no banco local, porque um driver pode travar apenas nele.
- O `pg_cron` só pode ser criado no banco principal, `postgres`. Uma migração que o crie falha no `largo_test`.
- Fila e agendador são extensões abertas do Postgres. O login é a parte que mais prende o LARGO ao Supabase.
