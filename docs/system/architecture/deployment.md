---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
  - docs/product/requirements/non-functional/reliability.md
  - docs/product/requirements/non-functional/flexibility.md
---

# Implantação

Cada pessoa tem uma instância, com um único usuário. Nada fica ligado o tempo todo: a API dorme sem uso e acorda com
um acesso, uma mensagem ou o horário dos avisos.

![Implantação de uma instância](diagrams/deployment.drawio.svg)

| Onde | O que roda |
| --- | --- |
| Celular ou computador do dono | O front, no navegador |
| Vercel, em São Paulo (`gru1`) | Os arquivos do front e a API, em contêiner |
| Supabase, em São Paulo (`sa-east-1`) | PostgreSQL 17 |
| Cloudflare R2 | Os buckets de comprovantes e de backup |

A Vercel é a única entrada: cuida do HTTPS, entrega o front e encaminha `/api` ao [servidor](building-blocks/server.md),
no mesmo endereço. Ela não confere a sessão do dono; quem confere é o servidor.

O Supabase é usado só como PostgreSQL. A API automática que ele cria sobre as tabelas fica desligada, para o servidor
ser o único caminho até os dados.

A cópia de segurança fica fora do banco da instância. Com ela, uma instância nova recupera os dados em até 2
horas, como pede a [cópia de segurança](../../product/requirements/non-functional/reliability.md#nfr-rel-03).

## Entrega

1. O trabalho sai da `main` em uma branch curta e volta por PR, com as verificações aprovadas.
2. A cada merge na `main`, o GitHub Actions aplica as migrações no banco e depois publica na Vercel.
3. Uma publicação roda por vez. Se uma etapa falha, as seguintes não rodam.

Entre a migração e a publicação, o código antigo roda com o banco já mudado. Por isso, uma coluna só é apagada na
versão seguinte à que parou de usá-la.

Os segredos ficam onde são usados: os da API na Vercel, os da publicação no GitHub e os locais em um
arquivo fora do git.

Quem faz um fork instala a própria instância com as próprias chaves, sem alterar o código, como pede
[instalar a própria instância](../../product/requirements/non-functional/flexibility.md#nfr-flex-01).
