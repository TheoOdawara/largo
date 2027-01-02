# Eficiência de desempenho

**Característica (ISO/IEC 25010:2023):** `PERF`

Quanto o dono espera por uma resposta.

<a id="nfr-perf-01"></a>

## NFR-PERF-01 — Tempo de resposta da conversa

O sistema deve responder a cada mensagem do dono dentro dos tempos dos critérios de aceite.

### Critérios de aceite

- **NFR-PERF-01.1** — 95% das mensagens de texto têm resposta em até 10 segundos.
- **NFR-PERF-01.2** — 95% das fotos, PDFs de uma página e mensagens de voz de até 1 minuto têm resposta em até 30 segundos.
- **NFR-PERF-01.3** — Um arquivo que leva mais de 30 segundos recebe nesse prazo a confirmação de que está sendo lido.

| Atributo | Valor |
| --- | --- |
| Justificativa | Uma resposta lenta faz o dono deixar o registro para depois. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-perf-02"></a>

## NFR-PERF-02 — Tempo de abertura da interface

O sistema deve mostrar a tela do mês no celular dentro do tempo do critério de aceite.

### Critérios de aceite

- **NFR-PERF-02.1** — Com 5 anos de lançamentos e conexão 4G, o conteúdo principal da tela do mês aparece em até 2,5 segundos em 75% das aberturas.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono consulta o mês em intervalos curtos. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
