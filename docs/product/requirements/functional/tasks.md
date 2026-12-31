# Tasks e agenda

**Código da área:** `TSK`

O dono larga uma task na conversa ou na interface e o LARGO a guarda, organiza por prazo e mostra ao lado dos eventos do Google Agenda. Os eventos ficam no Google; as tasks, no LARGO.

<a id="fr-tsk-01"></a>

## FR-TSK-01 — Criar task pela conversa

> Como dono, quero largar uma task por mensagem, para tirá-la da cabeça na hora.

O sistema deve criar uma task a partir de uma mensagem de texto, voz ou foto do dono.

**Critérios de aceite**

- **FR-TSK-01.1** — Dada a mensagem "entregar o relatório sexta", quando o dono a envia, então existe uma task com esse título e prazo na próxima sexta-feira.
- **FR-TSK-01.2** — Dada uma mensagem com uma task e um gasto, quando o dono a envia, então os dois são criados.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer largar tasks do mesmo jeito que larga gastos. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-02"></a>

## FR-TSK-02 — Gerenciar tasks na interface

> Como dono, quero criar, editar, concluir e excluir tasks na interface, para controlar todas em um lugar.

O sistema deve permitir ao dono manter suas tasks pela interface, da criação à conclusão ou exclusão.

**Critérios de aceite**

- **FR-TSK-02.1** — Dada uma task, quando o dono muda o prazo, então ela muda de lugar nas listas por prazo.
- **FR-TSK-02.2** — Dada uma task concluída, quando o dono a reabre, então ela volta para a lista de abertas.

| Atributo | Valor |
| --- | --- |
| Justificativa | A interface é onde o dono controla todas as tasks. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-03"></a>

## FR-TSK-03 — Ver o que fazer

> Como dono, quero ver as tasks atrasadas, de hoje e dos próximos dias, para saber por onde começar.

O sistema deve listar as tasks abertas agrupadas em atrasadas, hoje, próximos 7 dias, depois e sem prazo.

**Critérios de aceite**

- **FR-TSK-03.1** — Dadas tasks de origens diferentes, quando o dono abre a lista, então cada uma mostra a origem e pode ser filtrada por ela.

| Atributo | Valor |
| --- | --- |
| Justificativa | Tasks próprias, da faculdade e do GitHub ficam na mesma lista. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-04"></a>

## FR-TSK-04 — Ver a agenda

> Como dono, quero ver meus eventos junto das tasks com prazo, para enxergar o dia inteiro.

O sistema deve mostrar os eventos do Google Agenda e as tasks com prazo no mesmo calendário.

**Critérios de aceite**

- **FR-TSK-04.1** — Dado um evento criado no Google Agenda, quando passam 15 minutos, então ele aparece no LARGO.
- **FR-TSK-04.2** — Dada uma task com prazo, quando o dono abre o Google Agenda, então ela não está lá.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu eventos na agenda e tasks no LARGO. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-05"></a>

## FR-TSK-05 — Criar evento pela conversa

> Como dono, quero marcar um compromisso por mensagem, para não abrir a agenda.

O sistema deve criar no Google Agenda o evento que o dono pedir pela conversa.

**Critérios de aceite**

- **FR-TSK-05.1** — Dada a mensagem "dentista terça às 15h", quando o dono a envia, então existe um evento na próxima terça, às 15h, e a resposta permite desfazer.
- **FR-TSK-05.2** — Dado um horário já ocupado, quando o evento é criado, então a resposta diz qual evento coincide.

| Atributo | Valor |
| --- | --- |
| Justificativa | O LARGO organiza a agenda a pedido do dono. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-06"></a>

## FR-TSK-06 — Alterar evento pela conversa

> Como dono, quero remarcar ou cancelar um compromisso por mensagem, para ajustar o dia na hora.

O sistema deve alterar ou cancelar no Google Agenda o evento que o dono indicar pela conversa.

**Critérios de aceite**

- **FR-TSK-06.1** — Dado um evento, quando o dono pede para mudá-lo de horário, então ele muda no Google Agenda e a resposta mostra o horário antigo e o novo.
- **FR-TSK-06.2** — Dados dois eventos que correspondem ao pedido, quando o dono o envia, então o LARGO pergunta qual deles.

| Atributo | Valor |
| --- | --- |
| Justificativa | O LARGO organiza a agenda a pedido do dono. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |

<a id="fr-tsk-07"></a>

## FR-TSK-07 — Consultar tasks e agenda

> Como dono, quero perguntar o que tenho para fazer, para me organizar pela conversa.

O sistema deve responder a perguntas do dono sobre suas tasks e eventos.

**Critérios de aceite**

- **FR-TSK-07.1** — Dadas tasks e eventos de amanhã, quando o dono pergunta o que tem amanhã, então a resposta lista os dois, por horário.

| Atributo | Valor |
| --- | --- |
| Justificativa | A conversa precisa cobrir tasks como cobre finanças. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M3 |
| Desde | v1.0.0 |
