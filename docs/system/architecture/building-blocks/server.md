---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/**
---

# Servidor

A parte do SvelteKit que roda na Vercel. É a única que acessa o Supabase e os serviços externos.

## Partes

| Parte | O que faz |
| --- | --- |
| Bloqueio de acesso | Em `hooks.server.ts`, barra todo pedido sem sessão completa, exceto as rotas liberadas em uma lista. |
| Telas e formulários | Leem e gravam o que a interface pede. |
| Endereço do Telegram | Aceita só as mensagens da conta que o dono vinculou e as põe na fila. |
| Endereço do agendador | Chamado a cada minuto, processa o que ficou na fila e envia os avisos que venceram. |
| Assuntos | Lançamentos, contas, conversa e os demais, cada um com as próprias regras, consultas e telas. |
| Serviços | Banco, Gemini, Telegram, arquivos e relógio, cada um atrás de uma interface. |

A pasta de cada parte está no `AGENTS.md`, na raiz do repositório.

## Limites

- As regras de dinheiro não conhecem banco, rede nem SvelteKit.
- O processo dorme sem uso: nada que precise sobreviver fica só na memória.
- Bancos, Canvas, Gmail e GitHub são acessados só para leitura.

## Variáveis de ambiente

`src/env.ts` declara e valida todas. Se uma faltar ou for inválida, o app não inicia e diz o nome dela, nunca o valor.

## Para mudar com segurança

- Uma regra nova entra nas [regras de negócio](../../../product/requirements/business-rules.md) e é testada com
  versões falsas dos serviços e do relógio.
- Um endereço novo já nasce bloqueado. Liberá-lo exige pôr o endereço na lista.
- O que chega pela fila pode chegar duas vezes, como em [Fila e avisos](../concepts/queue-and-scheduling.md).
