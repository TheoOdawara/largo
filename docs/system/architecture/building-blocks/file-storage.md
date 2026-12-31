---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/finance.md
  - docs/product/requirements/non-functional/reliability.md
---

# Arquivos no R2

Dois buckets separados no Cloudflare R2, acessados pela API do S3.

| Bucket | O que guarda | Quem grava |
| --- | --- | --- |
| Comprovantes | A foto ou o arquivo original de cada registro | Servidor |
| Backup | A cópia dos registros e dos comprovantes | A rotina de backup, [a decidir](../README.md#a-decidir) |

## Comprovantes

- O arquivo é gravado antes do registro. Se algo falhar entre os dois, sobra um arquivo sem registro, e nunca um
  registro que aponta para um arquivo que não existe.
- Quando o dono exclui o original, o arquivo some e o registro continua, como pede
  [guardar o comprovante](../../../product/requirements/functional/finance.md#fr-fin-16).

## Backup

A cópia tem no máximo 24 horas e fica fora da máquina da instância, como pede a
[cópia de segurança](../../../product/requirements/non-functional/reliability.md#nfr-rel-03).
