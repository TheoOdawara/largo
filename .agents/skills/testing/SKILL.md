---
name: testing
description: Onde fica cada tipo de teste do LARGO e como ele se isola do resto. Use antes de escrever ou mudar um teste.
---

# Testes

Os do Vitest ficam em `__tests__/`, na pasta do código que testam, e as versões falsas, em `__mocks__/`.

| Tipo | Ferramenta | Onde | Para quê |
| --- | --- | --- | --- |
| Regras | Vitest, sem banco | `*.test.ts` | A maioria: cálculo, validação e decisão |
| Banco | Vitest, com o Supabase local | `*.db.test.ts` | Consulta, migração, fila e mensagem repetida |
| Tela | Playwright | `e2e/` | Só os caminhos principais, em 360 px |
| Login | Playwright | `e2e/access/` | O que depende da conta do dono |
| Sem internet | Playwright, só no Chromium | `e2e/access/offline.test.ts` | O service worker |

## Como cada um se isola

- **Banco:** os testes usam o `largo_test`, criado no começo e apagado no fim. Os dados de desenvolvimento ficam
  intactos.
- **Login:** usa um segundo Supabase, em outras portas, e os testes apagam a conta do dono dele. Rodam um por vez, porque
  a instância tem um dono só.
- **Service worker:** fica bloqueado em todos os testes, menos nos sem internet.
- **Gemini, Telegram, arquivos e relógio:** entram por interface, e o teste usa a versão falsa. O acerto do Gemini é
  medido à parte, sob comando, porque gasta a cota.

## Acessibilidade

`e2e/accessibility.ts` tem as quatro larguras e as funções que procuram violação das WCAG 2.2 AA e rolagem horizontal. A
página `/components` passa por elas nos dois temas.
