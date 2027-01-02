---
covers:
  - AGENTS.md
  - docs/product/design/**
  - docs/product/requirements/non-functional/interaction-capability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
  - src/app.html
  - src/lib/offline/**
  - src/lib/ui/**
  - src/routes/(app)/**
---

# Interface

As telas que o dono usa no celular e no computador. O servidor entrega a primeira já montada, e o Svelte cuida do resto
no navegador.

## Como funciona

- Uma tela recebe os dados pelo `load` do servidor e grava por formulário. O SvelteKit cuida dos dois.
- Cada componente traz o próprio CSS, isolado do resto da página. As cores e as medidas vêm dos
  [tokens](../../../product/design/tokens.md).
- O tema escolhido fica no `localStorage`. Um script curto em `src/app.html` o aplica antes do primeiro desenho da
  página, com ou sem internet, e por isso o servidor não sabe qual é o tema.
- As telas de quem entrou ficam em `src/routes/(app)/`, com o menu. A entrada e o primeiro acesso ficam fora dele.
- O layout principal mostra os avisos, e qualquer tela chama `showToast` para abrir um.
- Botão, campo e diálogo são HTML nativo. O Bits UI entra só onde o nativo não resolve, como em uma busca com sugestões.

## Sem internet

O service worker é um script que o navegador roda fora da página e por onde passa cada pedido dela. O do LARGO fica em
`src/lib/offline/service-worker.ts`, e o build lhe entrega a lista dos arquivos do app.

- Os arquivos do app vêm do aparelho. Uma tela vem do servidor, e a cópia abre quando ele não responde em 8
  segundos ou não há internet.
- Cada tela tem duas cópias, a página e os dados, porque pelo menu o SvelteKit pede só os dados.
- As cópias são feitas quando o dono entra e a cada visita. Só entra uma resposta 200 com a tela inteira: um
  redirecionamento guardado abriria a entrada no lugar de "Hoje".
- Uma versão nova refaz as cópias ao ser instalada, porque as antigas apontam para arquivos que somem na troca.
- `connection.offline`, em `src/lib/offline/connection.svelte.ts`, diz à tela se ela está sem conexão.

No `pnpm dev`, o service worker não é registrado. Ele é conferido no build, com `pnpm build` e `pnpm preview`.

## Limites

- Ela fala só com o [servidor](server.md), nunca direto com o Supabase ou um serviço externo.
- Ela não decide regra de dinheiro.
- Texto que vem de fora nunca entra por `{@html}`.

## Para mudar com segurança

- Uma tela nova que deva abrir sem internet entra em `offlineScreens`, em `src/lib/offline/screens.ts`, e desabilita sem
  conexão o que depende do servidor.
- O service worker não pode ficar na raiz de `src/`: o SvelteKit compilaria o arquivo por conta própria, e o build teria
  dois.
- Toda função precisa caber em larguras de 360 a 1920 pixels e funcionar só com o teclado, como pede a
  [capacidade de interação](../../../product/requirements/non-functional/interaction-capability.md).
- A tela do mês tem prazo para abrir no 4G, definido em
  [desempenho](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-02).
