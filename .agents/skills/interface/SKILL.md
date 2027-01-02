---
name: interface
description: Regras de HTML, CSS, componentes e imagens do LARGO. Use antes de criar ou mudar uma tela, um componente, um estilo ou uma imagem.
---

# Interface

O projeto é um exemplo de HTML e CSS no mais alto nível. Usa os recursos mais atuais dos dois, e o elemento nativo vem
antes do JavaScript.

## Antes de começar

- [Design system](../../../docs/product/design/README.md): princípios e telas de referência.
- [Tokens](../../../docs/product/design/tokens.md): para que serve cada cor e medida.
- [Componentes](../../../docs/product/design/components.md): estados e regras de cada um.
- [Interface](../../../docs/system/architecture/building-blocks/interface.md): telas, avisos e uso sem internet.

## CSS

- O CSS fica no `<style>` de cada componente, com os valores de `src/lib/styles/tokens.css`. Componente lê só os papéis,
  nunca um primitivo ou uma cor escrita direto, e não usa `!important`.
- Vale todo recurso que já funciona no Chrome, no Safari e no Firefox, mesmo recém-chegado. O que falta em algum deles
  entra só dentro de `@supports`, e a tela funciona sem ele.
- O build entrega o CSS como foi escrito. A conversão para navegadores antigos impede a troca manual do tema.

## Componentes

- Os do design system ficam em `src/lib/ui/`, em subpastas por assunto. Os de um assunto do produto, em
  `src/lib/<assunto>/components/`.
- Um componente ou um estado novo entra também em `/components`, que mostra todos no `pnpm dev`. Fora dele, a página só
  abre com `COMPONENTS_PAGE=true`, como nos testes.
- Texto que vem de fora nunca entra na página por `{@html}`.

## Imagens

Imagem nova é SVG ou WebP. PNG só entra onde o formato é exigido, como no `apple-touch-icon`.
