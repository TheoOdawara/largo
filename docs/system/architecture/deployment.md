---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
  - docs/product/requirements/non-functional/reliability.md
  - docs/product/requirements/non-functional/flexibility.md
---

# Implantação

Cada pessoa tem uma instância, com um único usuário. Ela fica ligada o tempo todo, porque recebe mensagens e envia
avisos em horário marcado.

![Implantação de uma instância](diagrams/deployment.drawio.svg)

| Onde | O que roda |
| --- | --- |
| Celular ou computador do dono | O front, no navegador |
| Máquina da instância, a decidir | Caddy, servidor e PostgreSQL |
| Cloudflare R2 | Os buckets de comprovantes e de backup |

A cópia de segurança fica fora da máquina da instância. Com ela, uma instância nova recupera os dados em até 2
horas, como pede a [cópia de segurança](../../product/requirements/non-functional/reliability.md#nfr-rel-03).

## Entrega

1. O trabalho sai da `main` em uma branch curta e volta por PR.
2. Uma versão pronta ganha uma tag, como `v0.1.0`.
3. A instância roda a tag. Como a tag chega à máquina está [a decidir](README.md#a-decidir).

Quem faz um fork instala a própria instância com as próprias chaves, sem alterar o código, como pede
[instalar a própria instância](../../product/requirements/non-functional/flexibility.md#nfr-flex-01).
