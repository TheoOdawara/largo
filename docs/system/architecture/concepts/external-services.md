---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/connectors.md
  - docs/product/requirements/non-functional/security.md
---

# Serviços externos

O Telegram, o Gemini, os arquivos, os conectores e o relógio entram no servidor por interface. O código que decide não
sabe quem responde do outro lado, e o teste usa uma versão falsa no lugar.

O relógio está nessa lista porque quase toda regra depende do dia: o vencimento de uma conta, o fechamento do mês e
o horário de um aviso. Com um relógio falso, o teste escolhe a data.

O banco fica de fora: as consultas são testadas em um Postgres de verdade.

## Conectores

Pluggy, Google Agenda, Canvas, Gmail, Google Drive e GitHub são opcionais, e cada um usa as credenciais do dono.

| Situação | O que o LARGO faz |
| --- | --- |
| Desligado | O resto funciona sem ele. |
| Credencial inválida ao ligar | Ele continua desligado, e a interface diz o que falhou. |
| Autorização vencida ou revogada | O dono recebe no Telegram o nome do conector e o que fazer. |
| Credencial a 3 dias de expirar | O dono recebe a data e como renovar. |
| De volta depois de parado | O servidor busca os dados do período parado. |

O comportamento completo está em [conectores](../../../product/requirements/functional/connectors.md).

## Leitura e escrita

| Serviço | Acesso |
| --- | --- |
| Pluggy, Canvas, Gmail e GitHub | Só leitura |
| Google Agenda | Leitura e escrita de eventos |
| Google Drive | Escrita da cópia de segurança, no M1, e da cópia dos comprovantes, no M4 |
