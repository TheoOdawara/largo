---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/interaction-capability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
---

# Front

O site que o dono usa no celular e no computador. Fica em `apps/web/`, em HTML, CSS e TypeScript, sem framework.

## Como funciona

- A [hospedagem](../deployment.md) entrega os arquivos, e o navegador monta o HTML com o JSON que recebe de `/api`.
- O Bun empacota o front. O Eden chama a API com os tipos dela, então um campo que não existe falha na checagem.
- Botão, campo e painel são HTML nativo com CSS. Custom Element só onde há comportamento, com HTML, CSS e TypeScript
  em arquivos próprios.
- As cores e as medidas vêm de `apps/web/src/styles/tokens.css`, com um papel para cada uso e os temas claro e escuro.
- Um service worker próprio guarda os arquivos do app e o último dado visto, para ele abrir sem internet.

O padrão completo está na [spec da Fundação](../../../specs/foundation.md#padrao-do-front).

## Limites

- O front não aplica as regras de dinheiro e de tasks, que ficam no [servidor](server.md).
- Ele fala só com `/api`, nunca direto com o banco, o R2 ou um serviço externo.
- Texto que vem de fora entra na página por `textContent`, nunca por `innerHTML`.

## Para mudar com segurança

- Toda função precisa caber em larguras de 360 a 1920 pixels e funcionar só com o teclado, como pede a
  [capacidade de interação](../../../product/requirements/non-functional/interaction-capability.md).
- A tela do mês tem prazo para abrir no 4G, definido em
  [desempenho](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-02).
