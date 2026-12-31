# Avisos

**Código da área:** `NTF`

O LARGO procura o dono no Telegram quando há algo a fazer ou a saber: o dia que começa, um prazo, o mês que fechou ou um gasto fora do esperado.

<a id="fr-ntf-01"></a>

## FR-NTF-01 — Resumo da manhã

> Como dono, quero receber o meu dia pronto de manhã, para começar sem procurar nada.

O sistema deve enviar todo dia, no horário que o dono escolher, os eventos do dia, as tasks de hoje e atrasadas e as contas que vencem.

**Critérios de aceite**

- **FR-NTF-01.1** — Dado o horário das 7h, quando chega essa hora, então o resumo é enviado em até 5 minutos.
- **FR-NTF-01.2** — Dado um dia sem eventos, tasks nem contas, quando chega a hora, então o resumo diz que o dia está livre.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu o resumo diário. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-ntf-02"></a>

## FR-NTF-02 — Lembrar de conta

> Como dono, quero ser lembrado antes de uma conta vencer, para não pagar juros.

O sistema deve avisar o dono de cada conta aberta com a antecedência que ele definir.

**Critérios de aceite**

- **FR-NTF-02.1** — Dada a antecedência de 2 dias, quando faltam 2 dias para uma conta aberta vencer, então chega um aviso com beneficiário, valor e a opção de marcar como paga.
- **FR-NTF-02.2** — Dada uma conta já paga, quando chega a data do aviso, então nada é enviado.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu lembretes de prazo. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-ntf-03"></a>

## FR-NTF-03 — Lembrar de task

> Como dono, quero ser lembrado antes de um prazo, para entregar a tempo.

O sistema deve avisar o dono de cada task aberta com prazo com a antecedência que ele definir.

**Critérios de aceite**

- **FR-NTF-03.1** — Dada a antecedência de 1 dia, quando falta 1 dia para o prazo de uma task aberta, então chega um aviso com a opção de concluir.
- **FR-NTF-03.2** — Dada uma antecedência definida na própria task, quando o aviso é calculado, então ela vale no lugar da geral.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu lembretes de prazo. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-ntf-04"></a>

## FR-NTF-04 — Avisar o fechamento do mês

> Como dono, quero receber o resultado do mês, para saber como fechei sem abrir nada.

O sistema deve enviar no dia 1 o total ganho, o total gasto, o resultado e as três categorias que mais mudaram em relação ao mês anterior.

**Critérios de aceite**

- **FR-NTF-04.1** — Dado o mês encerrado, quando chega o dia 1, então os números enviados são iguais aos da interface naquele momento.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer saber todo mês quanto ganhou e gastou. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-ntf-05"></a>

## FR-NTF-05 — Avisar mês recalculado

> Como dono, quero saber quando um mês fechado mudou, para não confiar em um número velho.

O sistema deve avisar o dono quando a regra [BR-08](../business-rules.md#br-08) mudar o resultado de um mês já enviado.

**Critérios de aceite**

- **FR-NTF-05.1** — Dado o fechamento de janeiro já enviado, quando chega em fevereiro um gasto de janeiro, então o aviso traz o lançamento, o resultado anterior e o novo.
- **FR-NTF-05.2** — Dados vários lançamentos atrasados na mesma atualização, quando ela termina, então chega um aviso só.

| Atributo | Valor |
| --- | --- |
| Justificativa | Bancos entregam movimentos com atraso. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-ntf-06"></a>

## FR-NTF-06 — Avisar limite

> Como dono, quero saber quando estou perto do limite de uma categoria, para frear a tempo.

O sistema deve avisar o dono quando os gastos de uma categoria alcançarem 80% e 100% do limite do mês.

**Critérios de aceite**

- **FR-NTF-06.1** — Dado um limite de R$ 800,00, quando os gastos chegam a R$ 640,00, então chega um aviso com o valor restante e o mês a que o limite se refere.
- **FR-NTF-06.2** — Dado um aviso de 80% já enviado no mês, quando entra outro gasto abaixo de 100%, então ele não se repete.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu alertas de gasto. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-ntf-07"></a>

## FR-NTF-07 — Avisar cobrança repetida

> Como dono, quero saber quando fui cobrado duas vezes, para contestar logo.

O sistema deve avisar o dono quando um banco trouxer duas cobranças do mesmo estabelecimento, com o mesmo valor, no mesmo dia e no mesmo cartão ou conta.

**Critérios de aceite**

- **FR-NTF-07.1** — Dadas duas cobranças iguais no mesmo dia, quando a segunda chega, então o aviso mostra as duas.
- **FR-NTF-07.2** — Dado que o dono disse que as duas estão certas, quando os mesmos movimentos são atualizados, então o aviso não volta.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu alertas de gasto. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-ntf-08"></a>

## FR-NTF-08 — Avisar aumento de recorrente

> Como dono, quero saber quando uma assinatura subiu, para decidir se continuo.

O sistema deve avisar o dono quando a cobrança de um gasto recorrente vier maior que a anterior.

**Critérios de aceite**

- **FR-NTF-08.1** — Dada uma assinatura de R$ 39,90, quando chega a cobrança de R$ 44,90, então o aviso mostra os dois valores.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu alertas de gasto. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |
