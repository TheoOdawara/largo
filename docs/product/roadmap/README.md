# Roadmap

O estado de cada item fica no GitHub, no [Project](https://github.com/users/TheoOdawara/projects/10) e nos
[milestones](https://github.com/TheoOdawara/largo/milestones). Não há sprint: a próxima tarefa começa quando a anterior
termina.

**Objetivo do produto:** o dono larga no LARGO o que gastou, o que tem a pagar e o que tem a fazer, e sabe
exatamente como está sem preencher planilha.

## M1 — Finanças pelo Telegram

O dono registra por texto, foto e voz, corrige e consulta na interface, com ou sem internet, e recebe o fechamento do
mês. No GitHub: [M1](https://github.com/TheoOdawara/largo/milestone/2).

Os épicos estão na ordem em que são feitos. A cópia de segurança vem logo depois dos primeiros lançamentos, porque o app
recebe dados reais desde cedo.

| Épico | Issue | Cobre |
| --- | --- | --- |
| Entrar no LARGO | [#19](https://github.com/TheoOdawara/largo/issues/19) | FR-ACC-01, NFR-SEC-05, NFR-INTR-01, NFR-INTR-02, NFR-INTR-03 |
| Lançar e ver o mês | [#20](https://github.com/TheoOdawara/largo/issues/20) | FR-FIN-01, FR-FIN-02, FR-FIN-03, FR-FIN-05, FR-FIN-09, FR-FIN-10, FR-FIN-17, FR-FIN-18, NFR-PERF-02 |
| Cópia de segurança | [#21](https://github.com/TheoOdawara/largo/issues/21) | NFR-REL-03 |
| Registrar por texto | [#22](https://github.com/TheoOdawara/largo/issues/22) | FR-ACC-02, FR-CHT-01, FR-CHT-04, FR-CHT-05, FR-CHT-07, FR-CHT-09, FR-FIN-04, NFR-REL-01, NFR-REL-02, NFR-SEC-03, NFR-PERF-01 |
| Contas a pagar | [#23](https://github.com/TheoOdawara/largo/issues/23) | FR-FIN-06, FR-FIN-07, FR-NTF-02 |
| Registrar por foto e voz | [#24](https://github.com/TheoOdawara/largo/issues/24) | FR-CHT-02, FR-CHT-03, FR-CHT-08, FR-FIN-16, NFR-FUNC-01, NFR-SEC-02 |
| Recorrentes e parcelas | [#25](https://github.com/TheoOdawara/largo/issues/25) | FR-FIN-11, FR-FIN-12, FR-FIN-13 |
| Limites | [#26](https://github.com/TheoOdawara/largo/issues/26) | FR-FIN-14, FR-NTF-06 |
| Perguntar e receber o fechamento | [#27](https://github.com/TheoOdawara/largo/issues/27) | FR-CHT-06, FR-NTF-04, FR-NTF-05 |
| Instalar a própria instância | [#28](https://github.com/TheoOdawara/largo/issues/28) | NFR-FLEX-01 |

Os outros marcos estão na [visão geral](../requirements/overview.md#marcos) e ganham épicos quando forem planejados.
No GitHub: [M2](https://github.com/TheoOdawara/largo/milestone/3), [M3](https://github.com/TheoOdawara/largo/milestone/4) e [M4](https://github.com/TheoOdawara/largo/milestone/5).

## Cobertura dos requisitos

Cada requisito aprovado do M1 está em um épico só.

| Requisito | Épico | Marco |
| --- | --- | --- |
| [FR-CHT-01](../requirements/functional/chat.md#fr-cht-01) — Registrar por texto | Registrar por texto | M1 |
| [FR-CHT-02](../requirements/functional/chat.md#fr-cht-02) — Registrar por foto ou arquivo | Registrar por foto e voz | M1 |
| [FR-CHT-03](../requirements/functional/chat.md#fr-cht-03) — Registrar por voz | Registrar por foto e voz | M1 |
| [FR-CHT-04](../requirements/functional/chat.md#fr-cht-04) — Avisar o que foi registrado | Registrar por texto | M1 |
| [FR-CHT-05](../requirements/functional/chat.md#fr-cht-05) — Perguntar o que falta | Registrar por texto | M1 |
| [FR-CHT-06](../requirements/functional/chat.md#fr-cht-06) — Consultar as finanças | Perguntar e receber o fechamento | M1 |
| [FR-CHT-07](../requirements/functional/chat.md#fr-cht-07) — Conversar por texto na interface | Registrar por texto | M1 |
| [FR-CHT-08](../requirements/functional/chat.md#fr-cht-08) — Enviar foto, arquivo e voz pela interface | Registrar por foto e voz | M1 |
| [FR-CHT-09](../requirements/functional/chat.md#fr-cht-09) — Deixar mensagem na fila | Registrar por texto | M1 |
| [FR-FIN-01](../requirements/functional/finance.md#fr-fin-01) — Cadastrar contas e cartões | Lançar e ver o mês | M1 |
| [FR-FIN-02](../requirements/functional/finance.md#fr-fin-02) — Registrar lançamento na interface | Lançar e ver o mês | M1 |
| [FR-FIN-03](../requirements/functional/finance.md#fr-fin-03) — Corrigir ou excluir lançamento | Lançar e ver o mês | M1 |
| [FR-FIN-04](../requirements/functional/finance.md#fr-fin-04) — Categorizar sozinho | Registrar por texto | M1 |
| [FR-FIN-05](../requirements/functional/finance.md#fr-fin-05) — Manter categorias | Lançar e ver o mês | M1 |
| [FR-FIN-06](../requirements/functional/finance.md#fr-fin-06) — Acompanhar contas a pagar | Contas a pagar | M1 |
| [FR-FIN-07](../requirements/functional/finance.md#fr-fin-07) — Marcar conta como paga | Contas a pagar | M1 |
| [FR-FIN-09](../requirements/functional/finance.md#fr-fin-09) — Fechar o mês | Lançar e ver o mês | M1 |
| [FR-FIN-10](../requirements/functional/finance.md#fr-fin-10) — Ver o mês por categoria | Lançar e ver o mês | M1 |
| [FR-FIN-11](../requirements/functional/finance.md#fr-fin-11) — Registrar recorrentes | Recorrentes e parcelas | M1 |
| [FR-FIN-12](../requirements/functional/finance.md#fr-fin-12) — Registrar parcelas | Recorrentes e parcelas | M1 |
| [FR-FIN-13](../requirements/functional/finance.md#fr-fin-13) — Prever os próximos meses | Recorrentes e parcelas | M1 |
| [FR-FIN-14](../requirements/functional/finance.md#fr-fin-14) — Definir limite por categoria | Limites | M1 |
| [FR-FIN-16](../requirements/functional/finance.md#fr-fin-16) — Guardar o comprovante | Registrar por foto e voz | M1 |
| [FR-FIN-17](../requirements/functional/finance.md#fr-fin-17) — Consultar sem internet | Lançar e ver o mês | M1 |
| [FR-FIN-18](../requirements/functional/finance.md#fr-fin-18) — Lançar e cadastrar sem internet | Lançar e ver o mês | M1 |
| [FR-NTF-02](../requirements/functional/notifications.md#fr-ntf-02) — Lembrar de conta | Contas a pagar | M1 |
| [FR-NTF-04](../requirements/functional/notifications.md#fr-ntf-04) — Avisar o fechamento do mês | Perguntar e receber o fechamento | M1 |
| [FR-NTF-05](../requirements/functional/notifications.md#fr-ntf-05) — Avisar mês recalculado | Perguntar e receber o fechamento | M1 |
| [FR-NTF-06](../requirements/functional/notifications.md#fr-ntf-06) — Avisar limite | Limites | M1 |
| [FR-ACC-01](../requirements/functional/access.md#fr-acc-01) — Entrar na interface | Entrar no LARGO | M1 |
| [FR-ACC-02](../requirements/functional/access.md#fr-acc-02) — Atender só o dono no Telegram | Registrar por texto | M1 |
| [NFR-FUNC-01](../requirements/non-functional/functional-suitability.md#nfr-func-01) — Acerto na leitura de documentos | Registrar por foto e voz | M1 |
| [NFR-PERF-01](../requirements/non-functional/performance-efficiency.md#nfr-perf-01) — Tempo de resposta da conversa | Registrar por texto | M1 |
| [NFR-PERF-02](../requirements/non-functional/performance-efficiency.md#nfr-perf-02) — Tempo de abertura da interface | Lançar e ver o mês | M1 |
| [NFR-INTR-01](../requirements/non-functional/interaction-capability.md#nfr-intr-01) — Celular e computador | Entrar no LARGO | M1 |
| [NFR-INTR-02](../requirements/non-functional/interaction-capability.md#nfr-intr-02) — Acessibilidade | Entrar no LARGO | M1 |
| [NFR-INTR-03](../requirements/non-functional/interaction-capability.md#nfr-intr-03) — Português do Brasil | Entrar no LARGO | M1 |
| [NFR-REL-01](../requirements/non-functional/reliability.md#nfr-rel-01) — Nenhuma mensagem perdida | Registrar por texto | M1 |
| [NFR-REL-02](../requirements/non-functional/reliability.md#nfr-rel-02) — Nenhum registro em dobro | Registrar por texto | M1 |
| [NFR-REL-03](../requirements/non-functional/reliability.md#nfr-rel-03) — Cópia de segurança | Cópia de segurança | M1 |
| [NFR-SEC-02](../requirements/non-functional/security.md#nfr-sec-02) — Conteúdo externo não dá ordens | Registrar por foto e voz | M1 |
| [NFR-SEC-03](../requirements/non-functional/security.md#nfr-sec-03) — Só o necessário vai para a IA | Registrar por texto | M1 |
| [NFR-SEC-05](../requirements/non-functional/security.md#nfr-sec-05) — Tráfego cifrado | Entrar no LARGO | M1 |
| [NFR-FLEX-01](../requirements/non-functional/flexibility.md#nfr-flex-01) — Instalar a própria instância | Instalar a própria instância | M1 |
