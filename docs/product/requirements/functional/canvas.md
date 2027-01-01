# Canvas

**Código da área:** `CVS`

Para quem estuda em uma instituição que usa o Canvas, o LARGO traz as entregas, as notas, os avisos e os materiais das matérias. É um conector opcional, como os outros.

<a id="fr-cvs-01"></a>

## FR-CVS-01 — Trazer entregas

> Como dono, quero que cada trabalho e prova vire task com prazo, para não perder entrega.

O sistema deve manter uma task para cada atividade com prazo das matérias em andamento do dono, pela regra [BR-11](../business-rules.md#br-11).

### Critérios de aceite

- **FR-CVS-01.1** — Dada uma atividade publicada com prazo, quando passa 1 hora, então existe uma task com título, matéria, prazo e link.
- **FR-CVS-01.2** — Dado um prazo que o professor mudou, quando passa 1 hora, então a task tem o prazo novo e o dono é avisado da mudança.
- **FR-CVS-01.3** — Dada uma atividade entregue no Canvas, quando passa 1 hora, então a task está concluída.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer as entregas da faculdade junto das outras tasks. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-cvs-02"></a>

## FR-CVS-02 — Avisar nota nova

> Como dono, quero saber quando sai uma nota, para não ficar abrindo o Canvas.

O sistema deve avisar o dono quando uma nota dele for lançada ou alterada.

### Critérios de aceite

- **FR-CVS-02.1** — Dada uma nota lançada, quando passa 1 hora, então chega um aviso com matéria, atividade e nota.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu notas no conector do Canvas. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-cvs-03"></a>

## FR-CVS-03 — Ver notas por matéria

> Como dono, quero ver minhas notas em cada matéria, para saber como estou em cada uma.

O sistema deve mostrar as notas do dono por matéria.

### Critérios de aceite

- **FR-CVS-03.1** — Dadas as notas de uma matéria, quando o dono a abre na interface, então vê cada atividade com a nota e o máximo possível.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu notas no conector do Canvas. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-cvs-04"></a>

## FR-CVS-04 — Repassar avisos dos professores

> Como dono, quero receber os comunicados das matérias, para não depender de abrir o Canvas.

O sistema deve enviar ao dono cada comunicado novo das matérias em andamento.

### Critérios de aceite

- **FR-CVS-04.1** — Dado um comunicado publicado, quando passa 1 hora, então chega no Telegram com matéria, título, resumo e link.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu avisos no conector do Canvas. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-cvs-05"></a>

## FR-CVS-05 — Perguntar sobre os materiais

> Como dono, quero perguntar sobre os materiais das aulas, para estudar e achar o que preciso.

O sistema deve responder a perguntas do dono com base nos arquivos publicados nas matérias em andamento.

### Critérios de aceite

- **FR-CVS-05.1** — Dado um arquivo que trata do assunto, quando o dono pergunta sobre ele, então a resposta cita o arquivo e a matéria de onde veio.
- **FR-CVS-05.2** — Dada uma pergunta que nenhum arquivo responde, quando o dono a envia, então a resposta diz que não encontrou nos materiais.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu materiais no conector do Canvas. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Could |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |
