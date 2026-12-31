# LARGO

Assistente pessoal com uma instância por pessoa. O que ele precisa fazer está em
[`docs/product/requirements/`](docs/product/requirements/README.md).

## Stack

- **Servidor:** Rust com Cargo, sem framework.
- **Banco:** PostgreSQL.
- **Front:** HTML, CSS e TypeScript, sem framework. O `tsc` converte cada `.ts` em um `.js`, e o npm serve só
  para instalá-lo.
- **Proxy:** Caddy, que cuida do HTTPS.
- **Arquivos e backup:** Cloudflare R2, pela API do S3, em buckets separados.
- **IA:** Gemini, para texto, foto, arquivo e voz.

## Linguagens e scripts

- Código do servidor em Rust, código do navegador em TypeScript.
- Scripts em shell.

## Arquitetura

- O servidor fica em `server/` e o front em `web/`. O servidor responde JSON em `/api`, e o navegador monta o
  HTML. O Caddy entrega os arquivos do front e repassa `/api`, no mesmo endereço.
- O servidor é um executável só: atende a API, recebe as mensagens do Telegram, processa a fila e dispara os
  avisos. Usa threads, sem `async` no código do projeto.
- As regras de dinheiro e de tasks não conhecem banco, rede nem HTTP. O que é externo e o relógio entram por
  `trait`, para o teste usar uma versão falsa.
- O servidor começa em um pacote do Cargo. Um trecho vira módulo ou pacote quando o papel dele já existe e a
  separação facilita a leitura ou impede uma dependência errada.
- Os comprovantes ficam no R2, e o banco guarda o caminho e o hash. O arquivo é gravado antes do registro.

## Convenções

- São escritos à mão: servidor HTTP e rotas, sessão, SQL, migrador, fila, agendador e clientes das APIs externas.
- Vêm de biblioteca: TLS, JSON, criptografia e hash de senha, driver do PostgreSQL e leitura de PDF.
- As migrações são arquivos SQL, cada uma em uma transação, com uma trava contra duas execuções ao mesmo tempo.
- Cada componente do front é um Custom Element com HTML, CSS e TypeScript em arquivos próprios, carregados pelo
  loader do projeto.
- Os diagramas são feitos no draw.io, exceto os de sequência e de estados, em Mermaid.
- Texto que vem de fora entra na página por `textContent`, nunca por `innerHTML`.

## Branches

- A `main` é a única branch permanente e está sempre funcionando.
- Cada trabalho sai dela em uma branch curta e volta por PR.
- Uma versão pronta ganha uma tag, como `v0.1.0`, e é a tag que a instância roda.

## Idioma

- **Inglês:** pastas, arquivos, tipos, funções, tabelas, colunas, rotas da API, branches e o prefixo do commit.
- **Português do Brasil:** comentários, telas, mensagens do Telegram, documentação, commits, PRs e issues.
