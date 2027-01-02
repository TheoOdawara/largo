# Finanças

**Código da área:** `FIN`

Aqui ficam os ganhos, os gastos, as contas a pagar, os limites e os investimentos do dono. A cada mês, a interface mostra quanto entrou, quanto saiu e em quê.

<a id="fr-fin-01"></a>

## FR-FIN-01 — Cadastrar contas e cartões

> Como dono, quero cadastrar minhas contas e cartões, para que cada gasto caia no mês certo.

O sistema deve permitir ao dono cadastrar, corrigir e arquivar contas bancárias e cartões de crédito, com os dias de fechamento e de vencimento da fatura de cada cartão.

### Critérios de aceite

- **FR-FIN-01.1** — Dado um cartão com fechamento no dia 25 e vencimento no dia 5, quando há uma compra nele em 20 de janeiro, então ela conta em fevereiro.
- **FR-FIN-01.2** — Dadas as contas e os cartões cadastrados, quando o dono define um deles como meio de pagamento padrão, então os registros sem meio de pagamento informado o usam, pela [BR-09](../business-rules.md#br-09).
- **FR-FIN-01.3** — Dado um cartão com compras lançadas, quando o dono muda o fechamento ou o vencimento dele, então as compras já lançadas continuam no mês em que estavam.
- **FR-FIN-01.4** — Dada uma conta ou um cartão com lançamentos, quando o dono o arquiva, então ele deixa de ser oferecido em lançamentos novos e continua nos antigos.
- **FR-FIN-01.5** — Dada uma conta ou um cartão arquivado, quando o dono o traz de volta, então ele volta a ser oferecido em lançamentos novos.

| Atributo | Valor |
| --- | --- |
| Justificativa | A regra [BR-01](../business-rules.md#br-01) depende da fatura de cada cartão. |
| Origem | Análise do kickoff de 2026-12-31; pedido de 2027-01-01 ([#47](https://github.com/TheoOdawara/largo/issues/47)) |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-02"></a>

## FR-FIN-02 — Registrar lançamento na interface

> Como dono, quero lançar um ganho, um gasto ou um estorno pela interface, para registrar quando já estou nela.

O sistema deve permitir ao dono criar um lançamento pela interface.

### Critérios de aceite

- **FR-FIN-02.1** — Dado o formulário com valor, data, categoria e meio de pagamento, quando o dono salva, então o lançamento aparece no mês em que conta.
- **FR-FIN-02.2** — Dada uma compra no cartão com a fatura calculada, quando o dono escolhe outra fatura, então a compra conta no mês em que vence a fatura escolhida.
- **FR-FIN-02.3** — Dado um estorno, quando o dono o registra em uma categoria de gasto, então ele abate os gastos dela pela [BR-05](../business-rules.md#br-05).

| Atributo | Valor |
| --- | --- |
| Justificativa | A interface controla tudo o que a conversa registra. |
| Origem | Dono, kickoff de 2026-12-31; pedido de 2027-01-01 ([#47](https://github.com/TheoOdawara/largo/issues/47)) |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-03"></a>

## FR-FIN-03 — Corrigir ou excluir lançamento

> Como dono, quero corrigir ou excluir um lançamento de qualquer origem, para que o mês reflita o que aconteceu.

O sistema deve permitir ao dono alterar ou excluir um lançamento pela interface.

### Critérios de aceite

- **FR-FIN-03.1** — Dado um lançamento, quando o dono muda o valor ou a categoria, então os totais do mês mudam junto.

| Atributo | Valor |
| --- | --- |
| Justificativa | A leitura automática erra, e o dono precisa poder consertar. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-04"></a>

## FR-FIN-04 — Categorizar sozinho

> Como dono, quero que cada lançamento já venha com categoria, para não classificar um por um.

O sistema deve atribuir uma categoria a cada lançamento criado sem uma.

### Critérios de aceite

- **FR-FIN-04.1** — Dado um lançamento novo sem categoria, quando ele é gravado, então recebe uma categoria da lista do dono.
- **FR-FIN-04.2** — Dado que o dono corrigiu a categoria de um estabelecimento, quando chega outro lançamento do mesmo estabelecimento, então ele recebe a categoria corrigida.

| Atributo | Valor |
| --- | --- |
| Justificativa | Classificar à mão é parte do trabalho que fez a planilha ser abandonada. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-05"></a>

## FR-FIN-05 — Manter categorias

> Como dono, quero ajustar a lista de categorias, para que ela descreva a minha vida.

O sistema deve permitir ao dono criar, renomear e unir categorias.

### Critérios de aceite

- **FR-FIN-05.1** — Dada uma instância nova, quando o dono abre as categorias, então encontra uma lista inicial em português.
- **FR-FIN-05.2** — Dadas duas categorias do mesmo tipo, de gasto ou de ganho, quando o dono une uma à outra, então os lançamentos das duas passam a uma só.

| Atributo | Valor |
| --- | --- |
| Justificativa | Os totais por categoria só ajudam quando as categorias fazem sentido para o dono. |
| Origem | Análise do kickoff de 2026-12-31; pedido de 2027-01-01 ([#47](https://github.com/TheoOdawara/largo/issues/47)) |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-06"></a>

## FR-FIN-06 — Acompanhar contas a pagar

> Como dono, quero ver as contas abertas, pagas e vencidas, para não atrasar nenhuma.

O sistema deve mostrar as contas a pagar com valor, vencimento e situação.

### Critérios de aceite

- **FR-FIN-06.1** — Dada uma conta com vencimento anterior a hoje e sem pagamento, quando o dono abre as contas, então ela aparece como vencida.
- **FR-FIN-06.2** — Dadas contas abertas, quando o dono abre a lista, então ela vem ordenada pelo vencimento mais próximo e mostra o total em aberto do mês.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu controlar contas a pagar na primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-07"></a>

## FR-FIN-07 — Marcar conta como paga

> Como dono, quero marcar uma conta como paga, para que ela vire gasto do mês.

O sistema deve permitir ao dono marcar uma conta como paga pela conversa ou pela interface.

### Critérios de aceite

- **FR-FIN-07.1** — Dada uma conta aberta, quando o dono a marca como paga, então existe um gasto com a data do pagamento ligado a ela.
- **FR-FIN-07.2** — Dada uma conta marcada como paga por engano, quando o dono desfaz, então ela volta a aberta e o gasto deixa de existir.

| Atributo | Valor |
| --- | --- |
| Justificativa | Antes de os bancos entrarem, só o dono sabe o que foi pago. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-08"></a>

## FR-FIN-08 — Dar baixa pelo banco

> Como dono, quero que a conta seja baixada quando o pagamento aparece no banco, para não marcar à mão.

O sistema deve marcar como paga a conta aberta cujo pagamento chega do banco ou de um extrato, pela regra [BR-06](../business-rules.md#br-06).

### Critérios de aceite

- **FR-FIN-08.1** — Dada uma conta aberta de R$ 120,00, quando chega do banco um pagamento de R$ 120,00 que a regra une a ela, então a conta fica paga com a data do banco.
- **FR-FIN-08.2** — Dado um pagamento que a regra manda perguntar, quando ele chega, então a conta segue aberta até o dono responder.

| Atributo | Valor |
| --- | --- |
| Justificativa | Tira do dono mais um passo manual. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-fin-09"></a>

## FR-FIN-09 — Fechar o mês

> Como dono, quero ver quanto ganhei, gastei e sobrou no mês, para saber exatamente como estou.

O sistema deve mostrar, para cada mês, o total ganho, o total gasto e o resultado.

### Critérios de aceite

- **FR-FIN-09.1** — Dados os lançamentos de um mês, quando o dono o abre, então os totais seguem as regras de [BR-01](../business-rules.md#br-01) a [BR-05](../business-rules.md#br-05).
- **FR-FIN-09.2** — Dado um total do mês, quando o dono o abre, então vê os lançamentos que o formam, e a soma deles é igual ao total.

| Atributo | Valor |
| --- | --- |
| Justificativa | É o resultado que o dono quer todo mês. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-10"></a>

## FR-FIN-10 — Ver o mês por categoria

> Como dono, quero ver em que gastei e comparar com o mês anterior, para entender o que mudou.

O sistema deve mostrar os gastos do mês por categoria ao lado dos do mês anterior.

### Critérios de aceite

- **FR-FIN-10.1** — Dados dois meses com lançamentos, quando o dono abre o mais recente, então cada categoria mostra o total dos dois meses e a diferença.

| Atributo | Valor |
| --- | --- |
| Justificativa | O total diz quanto; a categoria diz por quê. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-11"></a>

## FR-FIN-11 — Registrar recorrentes

> Como dono, quero registrar uma vez o que se repete, para não lançar salário, aluguel e assinatura todo mês.

O sistema deve permitir ao dono cadastrar ganhos e gastos recorrentes, com valor, periodicidade e data.

### Critérios de aceite

- **FR-FIN-11.1** — Dado um aluguel mensal de R$ 1.500,00 cadastrado, quando o dono vê os meses seguintes, então cada um traz o aluguel como previsto.
- **FR-FIN-11.2** — Dado um recorrente previsto, quando chega o lançamento real que a regra [BR-06](../business-rules.md#br-06) une a ele, então o previsto vira realizado e conta uma vez.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu recorrentes e parcelas na primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-12"></a>

## FR-FIN-12 — Registrar parcelas

> Como dono, quero que uma compra parcelada se espalhe pelas faturas, para saber quanto já está comprometido.

O sistema deve distribuir uma compra parcelada no cartão pelas faturas em que cada parcela cai.

### Critérios de aceite

- **FR-FIN-12.1** — Dada uma compra de R$ 600,00 em 3 vezes que entra na fatura de fevereiro, quando ela é registrada, então fevereiro, março e abril têm um gasto de R$ 200,00 cada.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu recorrentes e parcelas na primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-13"></a>

## FR-FIN-13 — Prever os próximos meses

> Como dono, quero ver o que já está comprometido nos próximos meses, para decidir antes de gastar.

O sistema deve mostrar os ganhos e gastos previstos dos próximos 12 meses, a partir de recorrentes, parcelas e contas abertas.

### Critérios de aceite

- **FR-FIN-13.1** — Dados recorrentes, parcelas e contas abertas, quando o dono abre um mês futuro, então vê cada previsto e o resultado previsto.
- **FR-FIN-13.2** — Dado um mês com previstos e realizados, quando o dono o abre, então os dois aparecem separados.

| Atributo | Valor |
| --- | --- |
| Justificativa | Recorrentes e parcelas só ajudam a decidir quando somados no futuro. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-14"></a>

## FR-FIN-14 — Definir limite por categoria

> Como dono, quero definir quanto quero gastar por mês em cada categoria, para me segurar antes de passar.

O sistema deve comparar os gastos de cada categoria com o limite mensal que o dono definir para ela.

### Critérios de aceite

- **FR-FIN-14.1** — Dado um limite de R$ 800,00 em mercado e R$ 600,00 gastos, quando o dono abre a categoria, então vê R$ 200,00 restantes e 75% usado, no mês que a regra [BR-07](../business-rules.md#br-07) define.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu limite por categoria na primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-15"></a>

## FR-FIN-15 — Acompanhar investimentos

> Como dono, quero ver quanto tenho investido, para enxergar o patrimônio separado dos gastos.

O sistema deve mostrar a posição atual de cada investimento recebido dos bancos conectados e o total.

### Critérios de aceite

- **FR-FIN-15.1** — Dado um banco conectado com investimentos, quando o dono abre os investimentos, então vê cada um com instituição, tipo, valor e data da posição.
- **FR-FIN-15.2** — Dado um aporte no mês, quando o dono abre o mês, então o aporte segue a regra [BR-04](../business-rules.md#br-04).

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu investimentos na primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-fin-16"></a>

## FR-FIN-16 — Guardar o comprovante

> Como dono, quero abrir o original de um gasto ou conta, para conferir ou provar depois.

O sistema deve guardar cada foto ou arquivo recebido junto do registro que ele gerou.

### Critérios de aceite

- **FR-FIN-16.1** — Dado um registro criado por foto, quando o dono o abre na interface, então pode ver e baixar o original.
- **FR-FIN-16.2** — Dado um original guardado, quando o dono o exclui, então ele some e o registro continua.

| Atributo | Valor |
| --- | --- |
| Justificativa | Sem o original, não há como conferir uma leitura nem comprovar um pagamento. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-fin-17"></a>

## FR-FIN-17 — Consultar sem internet

> Como dono, quero ver meus lançamentos sem internet, para saber como estou até no metrô.

O sistema deve mostrar, sem internet, os meses guardados no aparelho.

### Critérios de aceite

- **FR-FIN-17.1** — Dado o aparelho sem internet há menos de 30 dias, quando o dono abre o mês atual ou um dos 12 anteriores, então vê os lançamentos e os totais da última conexão, já com o que está na fila.
- **FR-FIN-17.2** — Dado o aparelho sem internet, quando o dono abre um mês mais antigo, então o LARGO diz que esse mês precisa de internet.
- **FR-FIN-17.3** — Dado um aparelho há 30 dias sem falar com a instância, quando o dono abre o LARGO nele, então os dados guardados são apagados e a fila continua guardada.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono fica sem internet no dia a dia e quer continuar usando o LARGO. |
| Origem | Dono, pedido de 2026-12-31 ([#39](https://github.com/TheoOdawara/largo/issues/39)); pedido de 2027-01-01 ([#47](https://github.com/TheoOdawara/largo/issues/47)) |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v4.0.0 |

<a id="fr-fin-18"></a>

## FR-FIN-18 — Lançar e cadastrar sem internet

> Como dono, quero lançar e corrigir sem internet, para não deixar o registro para depois.

O sistema deve permitir ao dono mudar lançamentos, categorias, contas e cartões sem internet.

### Critérios de aceite

- **FR-FIN-18.1** — Dado o aparelho sem internet, quando o dono cria, corrige ou exclui um lançamento, então o mês muda na hora e a mudança aparece como não enviada.
- **FR-FIN-18.2** — Dada uma fila com mudanças, quando a internet volta com o LARGO aberto, então elas são enviadas sem ação do dono e deixam de aparecer como não enviadas.
- **FR-FIN-18.3** — Dado um lançamento, uma categoria, uma conta ou um cartão mudado em dois aparelhos, quando os dois se conectam, então cada dado dele fica com a última mudança feita nesse dado.
- **FR-FIN-18.4** — Dada uma mudança enviada mais de uma vez por falha de rede, quando ela chega, então é aplicada uma única vez.
- **FR-FIN-18.5** — Dada uma mudança que não pode ser aplicada, quando ela é enviada, então o dono é avisado e pode corrigi-la ou descartá-la.
- **FR-FIN-18.6** — Dado o aparelho sem internet, quando o dono cria ou muda uma categoria, uma conta ou um cartão, então a mudança vale na hora nesse aparelho e aparece como não enviada.

| Atributo | Valor |
| --- | --- |
| Justificativa | Um gasto que espera a internet para ser lançado acaba esquecido. |
| Origem | Dono, pedido de 2026-12-31 ([#39](https://github.com/TheoOdawara/largo/issues/39)); pedido de 2027-01-01 ([#47](https://github.com/TheoOdawara/largo/issues/47)) |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v4.0.0 |
