---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/notifications.md
  - docs/product/requirements/functional/banks.md
  - docs/product/requirements/non-functional/reliability.md
  - docs/product/requirements/non-functional/performance-efficiency.md
---

# Fila e avisos

A fila e o agendador são escritos à mão e rodam em threads do servidor.

## Fila

O recebimento do Telegram põe a mensagem na fila, e a fila a processa. Uma leitura demorada não impede a chegada da
mensagem seguinte.

- **Nada se perde.** Com a instância parada, o Telegram guarda as mensagens por até 24 horas, e o requisito é
  processar tudo depois de uma [parada de até 12 horas](../../../product/requirements/non-functional/reliability.md#nfr-rel-01).
  Onde ficam as que já chegaram e ainda não foram processadas está [a decidir](../README.md#a-decidir).
- **Nada conta em dobro.** O Telegram pode entregar a mesma mensagem mais de uma vez, e ela gera
  [um só conjunto de registros](../../../product/requirements/non-functional/reliability.md#nfr-rel-02).
- **O dono não fica no escuro.** Um arquivo que leva mais de 30 segundos recebe a
  [confirmação de que está sendo lido](../../../product/requirements/non-functional/performance-efficiency.md#nfr-perf-01).

## Agendador

| Disparo | Quando | Marco |
| --- | --- | --- |
| Conta a vencer | Com a antecedência que o dono definiu | M1 |
| Fechamento do mês | No dia 1 | M1 |
| Atualização dos bancos | Ao menos uma vez por dia | M2 |
| Resumo da manhã | No horário que o dono escolheu | M3 |
| Task a vencer | Com a antecedência geral ou a da própria task | M3 |

Os avisos de limite, de mês recalculado, de cobrança repetida e de aumento de recorrente não têm horário: saem
quando um registro novo os provoca. Os critérios estão em
[avisos](../../../product/requirements/functional/notifications.md).
