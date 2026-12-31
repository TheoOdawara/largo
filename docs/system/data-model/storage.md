---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/reliability.md
---

# Armazenamento

| O que | Onde |
| --- | --- |
| Registros, configurações do dono e credenciais cifradas | PostgreSQL |
| Fotos e arquivos originais | Bucket de comprovantes, no R2 |
| Cópia de segurança | Bucket de backup, no R2 |

O banco e o R2 se ligam pelo caminho e pelo hash do arquivo, guardados no banco.

## Migrações

- Cada migração é um arquivo SQL e roda em uma transação.
- Uma trava impede duas execuções ao mesmo tempo.
- O migrador é escrito à mão e faz parte do servidor.

## Cópia de segurança

A cópia inclui os registros e os comprovantes, tem no máximo 24 horas e fica fora da máquina da instância, como pede
a [confiabilidade](../../product/requirements/non-functional/reliability.md#nfr-rel-03). O que a executa está
[a decidir](../architecture/README.md#a-decidir).
