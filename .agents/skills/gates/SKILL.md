---
name: gates
description: Verificações do LARGO, na ordem em que rodam, e os comandos para abrir o app e mudar o banco. Use antes de conferir uma mudança, rodar o app ou mexer no banco.
---

# Verificações e comandos

`pnpm check` roda todas em paralelo, as mesmas do CI. Durante o trabalho, basta a que cobre o arquivo mudado.

| Ordem | Comando | O que confere | Arquivos |
| --- | --- | --- | --- |
| 1 | `pnpm check:css` | CSS e uso dos tokens | `*.css` e `*.svelte`, em `src/` |
| 2 | `pnpm check:markdown` | Markdown | `*.md` |
| 3 | `pnpm check:format` | Formato. `pnpm format` corrige | Tudo, menos `docs/`, `drizzle/` e `*.md` |
| 4 | `pnpm check:unit` | Regras, sem banco | `src/**/*.test.ts`, menos `*.db.test.ts` |
| 5 | `pnpm check:types` | Tipos | `*.ts` e `*.svelte` |
| 6 | `pnpm check:lint` | Código | `*.js`, `*.ts` e `*.svelte` |
| 7 | `pnpm check:database` | Banco | `src/**/*.db.test.ts` |
| 8 | `pnpm check:browser` | Build e telas, no Chromium e no WebKit | `e2e/` |

- A `database` precisa do Supabase local ligado. A `browser` liga o próprio, em outras portas, e o apaga no fim.
- A `browser` faz o build de produção antes dos testes, e não há outra verificação de build.

## Rodar só uma parte

```sh
pnpm check:unit src/lib/access
pnpm check:database src/lib/server/database/__tests__/health.db.test.ts
pnpm build && pnpm exec playwright test e2e/theme.test.ts --project=chromium
```

Os testes de `e2e/access/` ficam nos projetos `access-chromium` e `access-webkit`. O segundo espera o primeiro, e
`--no-deps` tira a espera.

## Rodar o app

Na primeira vez:

```sh
pnpm install
cp .env.example .env
pnpm exec playwright install chromium webkit
pnpm supabase start
pnpm drizzle-kit migrate
```

O Supabase roda no Docker e baixa alguns GB de imagens na primeira vez. O `.env` pede a chave secreta dele, que
`pnpm supabase status -o env` mostra em `SECRET_KEY`, e um código de instalação de ao menos 32 caracteres.

- `pnpm dev` abre o app, sem o service worker.
- `pnpm build && pnpm preview` abre o build de produção, com o service worker.
- `pnpm supabase stop` desliga o Supabase local.

## Mudar o banco

1. Mudar `src/lib/server/database/tables.ts`.
2. `pnpm drizzle-kit generate` cria a migração em `drizzle/`.
3. `pnpm drizzle-kit migrate` a aplica no banco do `.env`.

Em produção, o CI aplica as migrações antes de publicar. `pnpm supabase config push` envia `supabase/config.jsonc` à
produção, depois de mostrar a diferença.
