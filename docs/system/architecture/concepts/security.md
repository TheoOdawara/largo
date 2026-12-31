---
covers:
  - AGENTS.md
  - docs/product/requirements/business-rules.md
  - docs/product/requirements/functional/access.md
  - docs/product/requirements/non-functional/security.md
---

# Segurança

Os critérios estão nos requisitos de [segurança](../../../product/requirements/non-functional/security.md) e de
[acesso](../../../product/requirements/functional/access.md). Aqui está qual bloco cumpre cada um.

## Quem entra

- **Interface:** o servidor confere a sessão em `/api` antes de responder qualquer dado. A sessão é escrita à mão,
  e o hash de senha vem de biblioteca.
- **Telegram:** o recebimento aceita só a conta que o dono vinculou. Uma mensagem de outra conta não entra na fila.

## Credenciais

O servidor cifra as credenciais dos conectores antes de gravá-las, com criptografia de biblioteca. Depois de
salvas, elas não aparecem na interface, nas mensagens nem nos registros de operação.

## Conteúdo de fora

E-mails, arquivos, fotos, issues e páginas do Canvas são dados, mesmo quando o texto deles parece um pedido.

- O Gemini devolve o que leu, e as regras do servidor decidem o que fazer com isso.
- Uma conta encontrada no Gmail só existe depois do aceite do dono, pela
  [BR-10](../../../product/requirements/business-rules.md#br-10).
- No front, esse texto entra na página por `textContent`, nunca por `innerHTML`.

## O que vai para a IA

O servidor envia ao Gemini só o conteúdo que a tarefa exige, sem credencial. Uma pergunta sobre um período leva só
os dados dele e do período de comparação.

## Tráfego

O Caddy cuida do HTTPS da interface. O servidor fala com os serviços externos e com o R2 por TLS, que vem de
biblioteca.
