# Bancos e extratos

**Código da área:** `BNK`

O LARGO busca os movimentos das contas do dono pelo Open Finance, sem a senha do banco e só para leitura. O que não vier por ali entra por extrato ou fatura em arquivo.

<a id="fr-bnk-01"></a>

## FR-BNK-01 — Conectar bancos

> Como dono, quero conectar meus bancos com a minha autorização, para que os movimentos cheguem sozinhos.

O sistema deve receber contas, cartões, movimentos e investimentos dos bancos que o dono autorizou no Open Finance.

**Critérios de aceite**

- **FR-BNK-01.1** — Dado um banco autorizado, quando o dono o conecta, então as contas e os cartões dele aparecem na interface com o saldo.
- **FR-BNK-01.2** — Dado um banco conectado, quando o dono o desconecta, então não chegam movimentos novos e os antigos continuam.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer que a parte bancária funcione sem ele. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-bnk-02"></a>

## FR-BNK-02 — Atualizar todo dia

> Como dono, quero ter os movimentos do dia anterior sem pedir, para que o mês esteja sempre em dia.

O sistema deve buscar os movimentos novos de cada banco conectado ao menos uma vez por dia.

**Critérios de aceite**

- **FR-BNK-02.1** — Dado um banco conectado, quando um movimento fica disponível no Open Finance, então ele aparece no LARGO em até 24 horas.
- **FR-BNK-02.2** — Dado um banco conectado, quando o dono abre a interface, então vê a data e a hora da última atualização dele.
- **FR-BNK-02.3** — Dado um lançamento vindo do banco que o dono corrigiu ou excluiu, quando o banco atualiza de novo, então a correção ou a exclusão continua valendo.

| Atributo | Valor |
| --- | --- |
| Justificativa | O fechamento só é exato com todos os movimentos e com as correções do dono. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-bnk-03"></a>

## FR-BNK-03 — Trazer o histórico

> Como dono, quero ter o passado que o banco entregar, para comparar meses desde o começo.

O sistema deve importar, na primeira conexão, todo o histórico de movimentos que o Open Finance devolver para o banco.

**Critérios de aceite**

- **FR-BNK-03.1** — Dado um banco que devolve 12 meses de movimentos, quando o dono o conecta, então os 12 meses aparecem com os totais.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer começar do que os bancos entregarem. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-bnk-04"></a>

## FR-BNK-04 — Importar extrato ou fatura

> Como dono, quero mandar extrato ou fatura em arquivo, para cobrir o que não vem pelo Open Finance.

O sistema deve criar os lançamentos de um extrato ou fatura enviado em PDF, imagem ou planilha, pela conversa ou pela interface.

**Critérios de aceite**

- **FR-BNK-04.1** — Dada uma fatura com 40 compras, quando o dono a envia, então os 40 lançamentos existem no cartão certo e o LARGO informa a quantidade e o total.
- **FR-BNK-04.2** — Dado um extrato em que a soma lida difere do total impresso, quando ele é importado, então o LARGO avisa a diferença.
- **FR-BNK-04.3** — Dado um arquivo já importado, quando o dono o envia de novo, então nenhum lançamento novo é criado.

| Atributo | Valor |
| --- | --- |
| Justificativa | O Open Finance não cobre todas as contas nem todos os períodos. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-bnk-05"></a>

## FR-BNK-05 — Unir registros repetidos

> Como dono, quero que o mesmo gasto vindo de lugares diferentes conte uma vez, para que o total esteja certo.

O sistema deve unir em um só os registros do mesmo fato vindos de origens diferentes, pela regra [BR-06](../business-rules.md#br-06).

**Critérios de aceite**

- **FR-BNK-05.1** — Dado um gasto registrado por foto, quando o mesmo gasto chega do banco, então existe um lançamento só, com a foto e o movimento do banco ligados a ele.
- **FR-BNK-05.2** — Dada uma dúvida, quando o LARGO pergunta, então o registro novo fica fora dos totais até o dono responder.
- **FR-BNK-05.3** — Dada uma união errada, quando o dono a desfaz, então os dois lançamentos voltam a existir e não se unem de novo.

| Atributo | Valor |
| --- | --- |
| Justificativa | Foto, banco, extrato e e-mail trazem o mesmo gasto, e somar duas vezes engana o dono. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-bnk-06"></a>

## FR-BNK-06 — Reconhecer movimentos internos

> Como dono, quero que pagar a fatura ou mover dinheiro entre contas minhas não conte como gasto, para o total não inflar.

O sistema deve identificar pagamento de fatura, transferência entre contas do dono, aporte e resgate, e tratá-los pelas regras [BR-02](../business-rules.md#br-02), [BR-03](../business-rules.md#br-03) e [BR-04](../business-rules.md#br-04).

**Critérios de aceite**

- **FR-BNK-06.1** — Dada uma saída de R$ 500,00 de uma conta do dono e a entrada de R$ 500,00 em outra dele no mesmo dia, quando as duas chegam, então nenhuma conta como ganho ou gasto.
- **FR-BNK-06.2** — Dado um movimento marcado como interno por engano, quando o dono o corrige, então ele passa a contar no mês.

| Atributo | Valor |
| --- | --- |
| Justificativa | Sem isso, a mesma compra contaria na fatura e no pagamento dela. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |
