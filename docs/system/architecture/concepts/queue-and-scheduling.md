---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/notifications.md
  - docs/product/requirements/functional/banks.md
  - docs/product/requirements/non-functional/reliability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
---

# Fila e avisos

A fila e o agendador ficam no banco. O servidor dorme sem uso, e nenhum dos dois conta com ele ligado.

## Fila

O Telegram chama um endereço do servidor a cada mensagem. O servidor a põe na fila, responde ao Telegram e já começa a
processá-la. Uma leitura demorada não impede a chegada da mensagem seguinte.

- **Nada se perde.** A mensagem só sai da fila quando o registro dela é gravado, na mesma transação. Se o servidor cair
  no meio, ela volta a ficar disponível e o agendador a retoma. Com a instância parada, o Telegram guarda as mensagens
  por até 24 horas, e o requisito é processar tudo depois de uma
  [parada de até 12 horas](../../../product/requirements/non-functional/reliability.md#nfr-rel-01).
- **Nada conta em dobro.** O Telegram pode entregar a mesma mensagem mais de uma vez. O banco aceita o número de cada
  uma só uma vez, e ela gera
  [um só conjunto de registros](../../../product/requirements/non-functional/reliability.md#nfr-rel-02).
- **O dono não fica no escuro.** Um arquivo que leva mais de 30 segundos recebe a
  [confirmação de que está sendo lido](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-01).

## Agendador

O `pg_cron` chama um endereço do servidor a cada minuto. O servidor retoma o que ficou na fila e envia os avisos cuja
hora chegou. O agendador da Vercel não serve no plano grátis: ele roda no máximo a cada 15 minutos, e o resumo da manhã
tem [tolerância de 5](../../../product/requirements/functional/notifications.md#fr-ntf-01).

| Disparo | Quando | Marco |
| --- | --- | --- |
| Conta a vencer | Com a antecedência que o dono definiu | M1 |
| Fechamento do mês | No dia 1 | M1 |
| Cópia de segurança atrasada | Quando a última passa de 24 horas | M1 |
| Atualização dos bancos | Ao menos uma vez por dia | M2 |
| Resumo da manhã | No horário que o dono escolheu | M3 |
| Task a vencer | Com a antecedência geral ou a da própria task | M3 |

Os avisos de limite, de mês recalculado, de cobrança repetida e de aumento de recorrente não têm horário: saem
quando um registro novo os provoca. Os critérios estão em
[avisos](../../../product/requirements/functional/notifications.md).
