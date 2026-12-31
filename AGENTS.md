# LARGO

Assistente pessoal com uma instância por pessoa. O que ele precisa fazer está em
[`docs/product/requirements/`](docs/product/requirements/README.md), e a aparência dele, em
[`docs/product/design/`](docs/product/design/README.md).

O repositório tem só documentação. A stack e a arquitetura ainda serão definidas, e a stack anterior, que aparece no
histórico do git, não vale mais.

## Convenções

- As cores e as medidas seguem [`docs/product/design/tokens.md`](docs/product/design/tokens.md). Componente lê só os
  papéis, nunca um primitivo ou uma cor escrita direto, e `!important` é proibido.
- Os diagramas são feitos no draw.io, exceto os de sequência e de estados, em Mermaid.

## Branches

- A `main` é a única branch permanente, está sempre funcionando e é a versão publicada.
- Cada trabalho sai dela em uma branch curta e volta por PR.

## Idioma

- **Inglês:** pastas, arquivos, tipos, funções, tabelas, colunas, rotas da API, branches e o prefixo do commit.
- **Português do Brasil:** comentários, telas, mensagens do Telegram, documentação, commits, PRs e issues.
