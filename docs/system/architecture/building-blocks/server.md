---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/**
---

# Servidor

Um executável só, escrito em Rust, que fica em `server/`. Ele fala com todos os serviços externos e é o único que
lê e grava no banco.

## Componentes

![Componentes do servidor](../diagrams/components-server.drawio.svg)

| Componente | O que faz |
| --- | --- |
| Servidor HTTP e rotas | Atende `/api`, confere a sessão do dono e responde JSON. |
| Recebimento do Telegram | Aceita só as mensagens da conta que o dono vinculou e as põe na fila. |
| Fila | Processa cada mensagem: lê com o Gemini, aplica as regras, grava e responde. |
| Agendador | Dispara, na hora certa, os avisos e a atualização dos conectores. |
| Regras de dinheiro e de tasks | Decidem o mês em que um gasto conta, o que é repetido e quando perguntar. |
| Acesso externo | Reúne o SQL, o migrador e os clientes do R2, do Telegram, do Gemini e dos conectores, atrás de `trait`. |

Os componentes são papéis dentro de um pacote só do Cargo. Um deles vira módulo ou pacote quando a separação
facilita a leitura ou impede uma dependência errada.

## Limites

- As regras de dinheiro e de tasks não conhecem banco, rede nem HTTP.
- O código do projeto não usa `async`: o trabalho simultâneo roda em threads.
- O servidor não monta HTML nem entrega os arquivos do front.
- Bancos, Canvas, Gmail e GitHub são acessados só para leitura.

## O que é escrito à mão

Servidor HTTP e rotas, sessão, SQL, migrador, fila, agendador e clientes das APIs externas. TLS, JSON,
criptografia, hash de senha, driver do PostgreSQL e leitura de PDF vêm de biblioteca.

## Para mudar com segurança

- Uma regra nova entra nas [regras de negócio](../../../product/requirements/business-rules.md) e é testada com
  versões falsas do banco, dos serviços e do relógio.
- Um serviço novo entra por `trait`, como em [Serviços externos](../concepts/external-services.md).
- O que chega pela fila pode chegar duas vezes, como em [Fila e avisos](../concepts/queue-and-scheduling.md).
