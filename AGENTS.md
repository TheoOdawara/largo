# LARGO

Assistente pessoal com uma instância por pessoa. O [mapa da documentação](docs/README.md) leva aos requisitos, ao design,
às specs e à arquitetura.

## Stack

- **App:** SvelteKit com TypeScript estrito, em um app só, na Vercel. O pacote é o pnpm, com versões exatas.
- **Supabase, no plano grátis:** Postgres, Auth, Storage, Queues (`pgmq`) e Cron (`pg_cron`).
- **Banco:** Drizzle, com o driver `pg` e o `attachDatabasePool` de `@vercel/functions`.
- **Telas:** CSS puro. O Bits UI entra só no componente que o HTML nativo não resolve.
- **App instalável:** `@vite-pwa/sveltekit`, com o Workbox.
- **IA:** Gemini, em um projeto com faturamento ativo.

## Linguagens e scripts

O app e os scripts novos são em TypeScript. O Node roda o script direto, como em `node e2e/start-app.ts`.

## Arquitetura

- O navegador fala só com o SvelteKit. Só o servidor acessa o Supabase.
- `src/routes/` tem as telas e os endereços. A rota é fina: confere a entrada, chama o assunto e devolve a resposta. A
  tela e o Telegram usam a mesma função.
- `src/lib/<assunto>/` tem um assunto, como `access`: partes de tela em `components/`, gravações e consultas em
  `server/`, a validação em `schema.ts` e cada cálculo em um arquivo com o nome dele, como `expiry.ts`.
- Regra de dinheiro é função pura, solta na pasta do assunto: não conhece banco, rede nem SvelteKit.
- `src/lib/server/` tem o que serve a todos: banco, erros, Gemini, Telegram, arquivos e relógio. Os quatro últimos
  entram por interface, para o teste usar uma versão falsa.
- `src/lib/ui/` tem os componentes do design system, e `src/lib/offline/`, o service worker.
- Uma pasta só nasce com o primeiro arquivo dela.

## Convenções

- `src/env.ts` declara e valida as variáveis de ambiente, e só ele.
- O Zod valida tudo que vem de fora: formulário, variável de ambiente, Telegram e resposta da IA.
- Falha prevista é uma classe que estende `ProblemError`, no formato da RFC 9457. As gerais ficam em
  `src/lib/server/errors/http.ts`, e as de um assunto, no `errors.ts` dele. Só `hooks.server.ts` monta a resposta e
  escreve no log.
- O banco muda só por migração do Drizzle, versionada no repositório.
- O registro e a baixa da mensagem na fila ficam na mesma transação.
- Os diagramas são feitos no draw.io, exceto os de sequência e de estados, em Mermaid.

## Branches e trabalho

Project host: GitHub

- A `main` é a única branch permanente e é a versão publicada. Cada merge publica. CI vermelho não entra nela, por
  convenção: o GitHub não bloqueia.
- Cada épico é uma branch e um PR, aberto quando a última tarefa termina. Trabalho fora de épico tem os próprios.
- As tarefas de um épico são criadas quando ele começa. Não há sprint nem estimativa.
- Só épico com regra de verdade, como fatura e parcelas, ganha uma spec.

## Idioma

- **Inglês:** pastas, arquivos, código, tabelas, colunas, rotas da API, branches e o prefixo do commit.
- **Português do Brasil:** comentários, telas, mensagens do Telegram, documentação, commits, PRs e issues.

## Armadilhas

- O `postgres.js` trava na Vercel com o pooler do Supabase.
- O `typescript-eslint` ainda não aceita o TypeScript 7.

## Skills do projeto

- `gates`: antes de conferir uma mudança, rodar o app ou mudar o banco.
- `testing`: antes de escrever ou mudar um teste.
- `interface`: antes de mexer em tela, componente ou imagem.
