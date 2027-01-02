# Regras de negócio

Valem em todas as áreas. Os termos estão no [glossário](glossary.md).

<a id="br-01"></a>

## BR-01 — Mês em que um gasto conta

Um gasto no cartão conta no mês em que vence a fatura dele, e cada parcela segue a própria fatura. Qualquer
outro gasto ou ganho conta no mês em que o dinheiro saiu ou entrou. Uma conta a pagar conta no mês do
pagamento e, até lá, é só prevista.

*Exemplo: R$ 600,00 em 3 vezes, comprados em 20 de janeiro, com a primeira parcela na fatura que vence em
fevereiro, contam R$ 200,00 em fevereiro, R$ 200,00 em março e R$ 200,00 em abril.*

<a id="br-02"></a>

## BR-02 — Pagamento de fatura

Pagar a fatura do cartão não é gasto: as compras dela já contaram pela [BR-01](#br-01). Juros, multa e
anuidade cobrados na fatura são gastos.

<a id="br-03"></a>

## BR-03 — Transferência entre contas do dono

Mover dinheiro entre contas do dono não é ganho nem gasto.

<a id="br-04"></a>

## BR-04 — Investimentos

Aporte e resgate não são ganho nem gasto. O rendimento aparece só nos investimentos.

<a id="br-05"></a>

## BR-05 — Estorno

Um estorno abate os gastos da categoria que o dono escolher para ele, no mês em que o estorno conta pela
[BR-01](#br-01). Não é ganho.

<a id="br-06"></a>

## BR-06 — Um fato, um registro

O mesmo gasto, ganho ou pagamento conta uma vez, mesmo que chegue por mensagem, foto, banco, extrato e e-mail.
Cada registro novo é comparado com o existente de data mais próxima que ainda não tem par daquela origem.
Contas abertas e recorrentes previstos entram na comparação pela data de vencimento. Em compra parcelada,
compara-se o valor da parcela. Um meio de pagamento preenchido pelo padrão do dono conta como não informado.

Há empate quando dois existentes estão à mesma distância e têm categoria ou descrição diferente.

**Política de acerto:** U (uma única regra se aplica)

| # | Vieram do mesmo banco ou arquivo | Valor | Conta ou cartão | Dias entre as datas | Empate | **BR-06: resultado** |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | sim | - | - | - | - | **ficam separados** |
| 2 | não | diferente | - | - | - | **ficam separados** |
| 3 | não | igual | diferente | - | - | **ficam separados** |
| 4 | não | igual | igual, não informado | [0..3] | não | **viram um só** |
| 5 | não | igual | igual, não informado | [0..3] | sim | **pergunta ao dono** |
| 6 | não | igual | igual, não informado | (3..10] | - | **pergunta ao dono** |
| 7 | não | igual | igual, não informado | > 10 | - | **ficam separados** |

Enquanto a pergunta está sem resposta, o registro novo não entra nos totais. Na união, valem a data, o
valor e a conta ou o cartão do banco, e a categoria que o dono escolheu.

<a id="br-07"></a>

## BR-07 — Mês do limite

O limite de uma categoria é consumido no mês em que o gasto conta pela [BR-01](#br-01). Uma compra de hoje no
cartão pode consumir o limite do mês seguinte.

<a id="br-08"></a>

## BR-08 — Lançamento atrasado

Nenhum mês é travado. Um lançamento que chega ou muda depois do fechamento entra no mês em que conta, e o
resultado daquele mês é recalculado.

<a id="br-09"></a>

## BR-09 — Gravar ou perguntar

São dados essenciais: de um lançamento, o valor; de uma conta a pagar, o valor e o vencimento; de uma task, o
título; de um evento, o título, o dia e a hora de início. Sem data informada, um lançamento usa a data do dia;
sem meio de pagamento, o padrão do dono. Um ganho usa dinheiro vivo quando o padrão é um cartão.

A leitura é duvidosa quando um dado essencial está ilegível ou tem mais de um valor possível.

**Política de acerto:** U (uma única regra se aplica)

| # | O que chegou | Dados essenciais | Leitura duvidosa | **BR-09: o LARGO** |
| --- | --- | --- | --- | --- |
| 1 | conta a pagar vinda do Gmail | - | - | **espera o aceite, pela [BR-10](#br-10)** |
| 2 | qualquer outro registro | completos | não | **grava e avisa** |
| 3 | qualquer outro registro | completos | sim | **pergunta antes de gravar** |
| 4 | qualquer outro registro | falta algum | - | **pergunta antes de gravar** |

<a id="br-10"></a>

## BR-10 — Conta vinda do e-mail

Uma conta a pagar encontrada no Gmail só existe depois do aceite do dono. O pedido de aceite mostra remetente,
beneficiário, valor e vencimento.

<a id="br-11"></a>

## BR-11 — Tasks de outros serviços

Título, prazo e conclusão de uma task vinda do Canvas ou do GitHub seguem o serviço de origem. Concluí-la no
LARGO a tira da lista do dono e não muda nada na origem. Se a origem a reabrir, ela volta.
