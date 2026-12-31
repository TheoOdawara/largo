# LARGO

Assistente pessoal com uma instância por pessoa. O que ele precisa fazer está em
[`docs/product/requirements/`](docs/product/requirements/README.md).

## Stack

- **Repositório:** monorepo com Turborepo e workspaces do Bun.
- **Bun 1.5.0** na máquina, no CI e na produção: executa, empacota, testa, formata e checa tipos e lint.
- **Front:** HTML, CSS e TypeScript, sem framework.
- **API:** Elysia 2, com o plugin AOT no build. O front a chama pelo Eden.
- **Banco:** PostgreSQL 17, com Prisma 8. Em produção, o Supabase é usado só como PostgreSQL.
- **Validação:** Zod.
- **Hospedagem:** Vercel, com o front estático e a API em contêiner.
- **Arquivos e backup:** Cloudflare R2, pela API do S3, em buckets separados.
- **IA:** Gemini, para texto, foto, arquivo e voz, em um projeto com faturamento ativo.

As bibliotecas têm versão exata no `package.json` e no lockfile.

## Linguagens e scripts

- Código e scripts do projeto em TypeScript, executados pelo Bun.

## Arquitetura

- O front fica em `apps/web/`, a API em `apps/api/` e os testes no navegador em `e2e/`. A API responde JSON em
  `/api`, no mesmo endereço do front, e o navegador monta o HTML.
- A API é um processo só: atende as rotas, recebe as mensagens do Telegram, processa a fila e dispara os avisos.
  Ela dorme sem uso, então nada depende de um processo sempre ligado.
- As regras de dinheiro e de tasks não conhecem banco, rede nem HTTP. O que é externo e o relógio entram por
  interface, para o teste usar uma versão falsa.
- Um trecho vira módulo ou pacote quando o papel dele já existe e a separação facilita a leitura ou impede uma
  dependência errada.
- Os comprovantes ficam no R2, e o banco guarda o caminho e o hash. O arquivo é gravado antes do registro.
- O app abre sem internet, com um service worker próprio.

## Convenções

- `apps/api/src/env.ts` valida as variáveis de ambiente ao iniciar e é o único arquivo que lê o ambiente.
- O banco muda só por migração do Prisma, versionada no repositório.
- O elemento nativo do HTML vem antes do JavaScript. Custom Element só onde há comportamento, com HTML, CSS e
  TypeScript em arquivos próprios.
- As cores e as medidas ficam em `apps/web/src/styles/tokens.css`. Componente lê só os papéis, nunca um primitivo
  ou uma cor escrita direto, e `!important` é proibido.
- Os diagramas são feitos no draw.io, exceto os de sequência e de estados, em Mermaid.
- Texto que vem de fora entra na página por `textContent`, nunca por `innerHTML`.

## Branches

- A `main` é a única branch permanente, está sempre funcionando e é a versão publicada.
- Cada trabalho sai dela em uma branch curta e volta por PR.

## Idioma

- **Inglês:** pastas, arquivos, tipos, funções, tabelas, colunas, rotas da API, branches e o prefixo do commit.
- **Português do Brasil:** comentários, telas, mensagens do Telegram, documentação, commits, PRs e issues.
