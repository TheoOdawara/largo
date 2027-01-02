# LARGO

Assistente pessoal com uma instância por pessoa. O que ele precisa fazer está em
[`docs/product/requirements/`](docs/product/requirements/README.md); a aparência, em
[`docs/product/design/`](docs/product/design/README.md); e como é construído, em
[`docs/system/architecture/`](docs/system/architecture/README.md).

A stack anterior, com Bun, Elysia e Prisma, aparece no histórico do git e não vale mais.

## Comandos

Na primeira vez:

```sh
pnpm install
cp .env.example .env
pnpm exec playwright install chromium webkit
pnpm supabase start
```

O Supabase roda no Docker. O primeiro `pnpm supabase start` baixa alguns GB de imagens. O `.env` pede a chave secreta
dele, que `pnpm supabase status -o env` mostra em `SECRET_KEY`, e um código de instalação de ao menos 32 caracteres.

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Abre o app no modo de desenvolvimento |
| `pnpm supabase start` | Liga o Supabase local, que o app e a verificação `database` usam. `stop` desliga |
| `pnpm supabase config push` | Envia `supabase/config.jsonc` à produção, depois de mostrar a diferença |
| `pnpm drizzle-kit generate` | Cria a migração do que mudou nas tabelas |
| `pnpm drizzle-kit migrate` | Aplica as migrações no banco do `.env` |
| `pnpm check` | Roda todas as verificações, em paralelo |
| `pnpm check:<nome>` | Roda uma só: `lint`, `css`, `format`, `markdown`, `types`, `unit`, `database` ou `browser` |
| `pnpm format` | Corrige o formato do código |

## Stack

- **App:** SvelteKit 3 com TypeScript 6.0 estrito, em um app só, publicado na Vercel com Node 26. O `typescript-eslint`
  ainda não aceita o TypeScript 7.
- **Supabase, no plano grátis:** Postgres, Auth, Storage, Queues (`pgmq`) e Cron (`pg_cron`).
- **Acesso ao banco:** Drizzle 1.0, em versão candidata, com o driver `pg` e o `attachDatabasePool` de
  `@vercel/functions`. O `postgres.js` não entra: ele trava na Vercel com o pooler do Supabase.
- **Validação:** Zod em tudo que vem de fora: formulário, variável de ambiente, Telegram e resposta da IA.
- **Telas:** CSS puro, no `<style>` de cada componente, com os tokens do design system. O Bits UI entra só no
  componente que o HTML nativo não resolve.
- **App instalável:** `@vite-pwa/sveltekit`, com o Workbox, para abrir sem internet e avisar de versão nova.
- **IA:** Gemini, em um projeto com faturamento ativo.
- **Ferramentas:** pnpm, ESLint, Stylelint, Prettier, markdownlint, `svelte-check`, Vitest e Playwright.

As bibliotecas têm versão exata no `package.json` e no lockfile.

## Arquitetura

```text
src/
  routes/              telas e endereços, inclusive os do Telegram e do agendador
  lib/
    <assunto>/         transactions, bills, chat…
      components/      partes de tela do assunto
      server/          gravações e consultas no banco
      installments.ts  um cálculo puro, com o nome do que calcula
      schema.ts        validação com Zod
    offline/           service worker, cópias das telas e aviso de versão
    install/           aviso de instalar
    ui/                componentes do design system, em subpastas por assunto
    styles/            tokens e base
    assets/            logo e outros arquivos importados pelas telas
    server/            banco, Gemini, Telegram, arquivos e relógio
  env.ts               variáveis de ambiente
  hooks.server.ts      bloqueio de quem não entrou e resposta de erro
static/                manifesto e ícones do app instalado
```

- O navegador fala só com o SvelteKit. Só o servidor acessa o Supabase.
- A rota é fina: confere a entrada, chama o assunto e devolve a resposta. A tela e o Telegram usam a mesma função.
- Regra de dinheiro é função pura: não conhece banco, rede nem SvelteKit. Ela fica solta na pasta do assunto, em um
  arquivo com o nome do que calcula, como `installments.ts`. O que acessa o banco fica em `server/`.
- Gemini, Telegram, arquivos e relógio entram por interface, para o teste usar uma versão falsa.
- Este é o ponto de partida, e cada assunto usa o que serve a ele. Uma pasta só nasce com o primeiro arquivo dela.

## Convenções

- `src/env.ts` valida as variáveis de ambiente e é o único arquivo que as declara.
- Falha prevista é uma classe que estende `ProblemError`, no formato da
  [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457). As gerais ficam em `src/lib/server/errors/http.ts`, e as de um
  assunto, no `errors.ts` dele. O código lança a classe, e só `hooks.server.ts` monta a resposta e escreve no log.
- O banco muda só por migração do Drizzle, versionada no repositório.
- O registro e a baixa da mensagem na fila ficam na mesma transação.
- O projeto é um exemplo de HTML e CSS no mais alto nível: usa os recursos mais atuais dos dois, e o elemento nativo vem
  antes do JavaScript.
- Vale todo recurso que já funciona no Chrome, no Safari e no Firefox, mesmo recém-chegado. O que falta em algum deles
  entra só dentro de `@supports`, e a tela funciona sem ele.
- O build entrega o CSS como foi escrito. A conversão para navegadores antigos impede a troca manual do tema.
- As cores e as medidas vêm de `src/lib/styles/tokens.css`, e [`tokens.md`](docs/product/design/tokens.md) diz para que
  cada uma serve. Componente lê só os papéis, nunca um primitivo ou uma cor escrita direto, e `!important` é proibido.
- Um componente novo ou um estado novo entra também em `/components`, que mostra todos no `pnpm dev`. Fora dele, a página
  só abre com `COMPONENTS_PAGE=true`, como nos testes.
- Texto que vem de fora nunca entra na página por `{@html}`.
- Imagem nova é SVG ou WebP. PNG só entra onde o formato é exigido, como no `apple-touch-icon`.
- Os diagramas são feitos no draw.io, exceto os de sequência e de estados, em Mermaid.

## Testes

- Os testes do Vitest ficam em `__tests__/`, na pasta do código que testam, e as versões falsas, em `__mocks__/`.
- **Regras:** Vitest, sem banco. É onde fica a maioria.
- **Banco:** Vitest com o Supabase no Docker, para fila, mensagem repetida e acesso sem login. Os arquivos terminam em
  `.db.test.ts`.
- **Login:** Playwright, em `e2e/access/`, com um segundo Supabase que o teste liga em outras portas e apaga no fim. A
  conta criada no Supabase local fica intacta. Estes testes rodam um por vez, porque a instância tem um dono só.
- **Sem internet:** `e2e/access/offline.test.ts`, só no Chromium. Nos outros testes, o service worker fica desligado.
- **Navegador:** Playwright, em largura de celular, só nos caminhos principais. A página `/components` passa também pelo
  axe, que confere a acessibilidade, em quatro larguras e nos dois temas.
- O acerto do Gemini é medido à parte, sob comando, porque gasta a cota.
- `pnpm check` roda na máquina as mesmas verificações do CI.
- CI vermelho não entra na `main`. É uma convenção: o GitHub não bloqueia o merge.

## Trabalho

- Cada marco dos requisitos é um milestone, e cada entrega grande é um épico. O
  [roadmap](docs/product/roadmap/README.md) tem a ordem deles.
- As tarefas de um épico são criadas quando ele começa. O épico inteiro é um PR, aberto quando a última tarefa termina, e
  o merge publica algo que funciona.
- Não há sprint nem estimativa: a próxima tarefa começa quando a anterior termina.
- Só épico com regra de verdade, como fatura e parcelas, ganha uma spec em `docs/specs/`.

## Branches

- A `main` é a única branch permanente, está sempre funcionando e é a versão publicada.
- Cada épico sai dela em uma branch e volta por PR. Um trabalho fora de épico tem a própria branch e o próprio PR.

## Idioma

- **Inglês:** pastas, arquivos, tipos, funções, tabelas, colunas, rotas da API, branches e o prefixo do commit.
- **Português do Brasil:** comentários, telas, mensagens do Telegram, documentação, commits, PRs e issues.
