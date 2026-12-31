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

<a id="migracoes"></a>

## Migrações

- O contrato do banco fica junto da API, em `apps/api/`, e cada mudança nele gera uma migração do Prisma, versionada no
  repositório.
- Cada PR confere as migrações e as aplica em um PostgreSQL 17 vazio.
- Em produção, o GitHub Actions as aplica antes de publicar, uma execução por vez. A trava é dele: em teste, duas
  migrações do Prisma ao mesmo tempo passaram e duplicaram o histórico.

## Cópia de segurança

A cópia inclui os registros e os comprovantes, tem no máximo 24 horas e fica fora do banco da instância, como pede
a [confiabilidade](../../product/requirements/non-functional/reliability.md#nfr-rel-03). O que a executa está
[a decidir](../architecture/README.md#a-decidir).
