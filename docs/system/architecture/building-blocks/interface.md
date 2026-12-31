---
covers:
  - AGENTS.md
  - docs/product/design/**
  - docs/product/requirements/non-functional/interaction-capability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
---

# Interface

As telas que o dono usa no celular e no computador. O servidor entrega a primeira já montada, e o Svelte cuida do resto
no navegador.

## Como funciona

- Uma tela recebe os dados pelo `load` do servidor e grava por formulário. O SvelteKit cuida dos dois.
- Cada componente traz o próprio CSS, isolado do resto da página. As cores e as medidas vêm dos
  [tokens](../../../product/design/tokens.md).
- Botão, campo e diálogo são HTML nativo. O Bits UI entra só onde o nativo não resolve, como em uma busca com sugestões.

## Limites

- Ela fala só com o [servidor](server.md), nunca direto com o Supabase ou um serviço externo.
- Ela não decide regra de dinheiro.
- Texto que vem de fora nunca entra por `{@html}`.

## Para mudar com segurança

- Toda função precisa caber em larguras de 360 a 1920 pixels e funcionar só com o teclado, como pede a
  [capacidade de interação](../../../product/requirements/non-functional/interaction-capability.md).
- A tela do mês tem prazo para abrir no 4G, definido em
  [desempenho](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-02).
