---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
  - docs/product/requirements/non-functional/reliability.md
  - docs/product/requirements/non-functional/flexibility.md
---

# Implantação

Cada pessoa tem uma instância, com um único usuário, nos planos grátis da Vercel e do Supabase.

![Implantação de uma instância](diagrams/deployment.drawio.svg)

| Onde | O que roda |
| --- | --- |
| Celular ou computador do dono | A interface, no navegador |
| Vercel, em São Paulo (`gru1`) | O servidor, em funções, e os arquivos do app |
| Supabase, em São Paulo (`sa-east-1`) | Banco, login e arquivos |
| GitHub Actions | A publicação e a cópia de segurança |
| Google Drive do dono | As cópias cifradas |

Na máquina de quem desenvolve, o Supabase roda no Docker. Não há endereço de teste por PR: ele precisaria de outro
banco ou usaria os dados reais do dono.

## Entrega

1. O trabalho sai da `main` em uma branch curta e volta por PR. As verificações rodam em paralelo, e um PR com CI
   vermelho não entra, por convenção.
2. A cada merge na `main`, o GitHub Actions repete as verificações, aplica as migrações no banco e só então publica na
   Vercel. A publicação automática da Vercel fica desligada.
3. Uma publicação roda por vez. Se uma etapa falha, as seguintes não rodam.

Entre a migração e a publicação, o código antigo roda com o banco já mudado. Por isso, uma coluna só é apagada na
versão seguinte à que parou de usá-la.

Quem faz um fork instala a própria instância com as próprias chaves, sem alterar o código, como pede
[instalar a própria instância](../../product/requirements/non-functional/flexibility.md#nfr-flex-01).
