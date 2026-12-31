---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/security.md
---

# PostgreSQL

Guarda os registros do dono: lançamentos, contas a pagar, categorias, tasks e o que liga cada um à sua origem. O
que ele guarda está no [modelo de dados](../../data-model/README.md), e como guarda, em
[armazenamento](../../data-model/storage.md).

## Limites

- Só o [servidor](server.md) lê e grava nele.
- As fotos e os arquivos ficam no R2. O banco guarda o caminho e o hash de cada um.
- As credenciais dos conectores são guardadas cifradas, como pede o requisito de
  [credenciais protegidas](../../../product/requirements/non-functional/security.md#nfr-sec-01).

## Para mudar com segurança

O banco muda só por migração: um arquivo SQL, em uma transação, com uma trava contra duas execuções ao mesmo
tempo.
