---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/**
---

# Servidor

A API do LARGO, em TypeScript, com Bun e Elysia. Fica em `apps/api/`, fala com todos os serviços externos e é a
única que lê e grava no banco.

## Componentes

![Componentes do servidor](../diagrams/components-server.drawio.svg)

| Componente | O que faz |
| --- | --- |
| Rotas | Atendem `/api`, conferem a sessão do dono e respondem JSON. |
| Recebimento do Telegram | É a rota que o Telegram chama a cada mensagem. Aceita só as da conta que o dono vinculou e as põe na fila. |
| Fila | Processa cada mensagem: lê com o Gemini, aplica as regras, grava e responde. |
| Agendador | Acordado uma vez por dia, dispara os avisos e a atualização dos conectores. |
| Regras de dinheiro e de tasks | Decidem o mês em que um gasto conta, o que é repetido e quando perguntar. |
| Acesso externo | Reúne as consultas ao banco e os clientes do R2, do Telegram, do Gemini e dos conectores, atrás de interfaces. |

Os componentes são papéis dentro de um pacote só. Um deles vira módulo ou pacote quando a separação
facilita a leitura ou impede uma dependência errada.

## Limites

- As regras de dinheiro e de tasks não conhecem banco, rede nem HTTP.
- O processo dorme sem uso: nada que precise sobreviver fica só na memória.
- O servidor não monta HTML nem entrega os arquivos do front, que são da [hospedagem](../deployment.md).
- Bancos, Canvas, Gmail e GitHub são acessados só para leitura.

## Variáveis de ambiente

`apps/api/src/env.ts` valida todas ao iniciar e é o único arquivo que as lê. Se uma faltar, a API não sobe e diz o
nome dela, nunca o valor.

## Para mudar com segurança

- Uma regra nova entra nas [regras de negócio](../../../product/requirements/business-rules.md) e é testada com
  versões falsas do banco, dos serviços e do relógio.
- Um serviço novo entra por interface, como em [Serviços externos](../concepts/external-services.md).
- O que chega pela fila pode chegar duas vezes, como em [Fila e avisos](../concepts/queue-and-scheduling.md).
