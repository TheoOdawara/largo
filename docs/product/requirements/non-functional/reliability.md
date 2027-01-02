# Confiabilidade

**Característica (ISO/IEC 25010:2023):** `REL`

O que o LARGO garante quando algo cai.

<a id="nfr-rel-01"></a>

## NFR-REL-01 — Nenhuma mensagem perdida

O sistema deve processar as mensagens enviadas enquanto a instância esteve fora do ar.

### Critérios de aceite

- **NFR-REL-01.1** — Depois de uma parada de até 12 horas, 100% das mensagens enviadas no período são processadas na volta.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono larga a informação e confia que ela foi registrada. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-rel-02"></a>

## NFR-REL-02 — Nenhum registro em dobro

O sistema deve criar os registros de cada mensagem uma única vez.

### Critérios de aceite

- **NFR-REL-02.1** — Quando a mesma mensagem é entregue 2 ou mais vezes, pelo Telegram ou pela interface, existe 1 conjunto de registros.

| Atributo | Valor |
| --- | --- |
| Justificativa | Uma falha de rede não pode virar gasto repetido. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-rel-03"></a>

## NFR-REL-03 — Cópia de segurança

O sistema deve permitir recuperar os dados da instância depois de uma perda total.

### Critérios de aceite

- **NFR-REL-03.1** — Existe uma cópia de registros e comprovantes com no máximo 24 horas, guardada fora da máquina da instância.
- **NFR-REL-03.2** — Seguindo o guia, uma instância nova fica com os dados da cópia em até 2 horas.

| Atributo | Valor |
| --- | --- |
| Justificativa | O histórico financeiro não pode depender de uma única máquina. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
