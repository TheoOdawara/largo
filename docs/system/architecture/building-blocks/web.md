---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/interaction-capability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
---

# Front

O site que o dono usa no celular e no computador. Fica em `web/`, em HTML, CSS e TypeScript, sem framework.

## Como funciona

- O Caddy entrega os arquivos, e o navegador monta o HTML com o JSON que recebe de `/api`.
- O `tsc` converte cada `.ts` em um `.js`. O npm serve só para instalá-lo.
- Cada componente é um Custom Element, com HTML, CSS e TypeScript em arquivos próprios, carregados pelo loader do
  projeto.

## Limites

- O front não aplica as regras de dinheiro e de tasks, que ficam no [servidor](server.md).
- Ele fala só com `/api`, nunca direto com o banco, o R2 ou um serviço externo.
- Texto que vem de fora entra na página por `textContent`, nunca por `innerHTML`.

## Para mudar com segurança

- Toda função precisa caber em larguras de 360 a 1920 pixels e funcionar só com o teclado, como pede a
  [capacidade de interação](../../../product/requirements/non-functional/interaction-capability.md).
- A tela do mês tem prazo para abrir no 4G, definido em
  [desempenho](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-02).
