# LARGO — Especificação de Requisitos de Software

**Versão:** 5.0.0 · **Data:** 2027-01-01 · [Changelog](CHANGELOG.md)

## Propósito

O LARGO é um assistente pessoal. O dono larga nele uma foto, um áudio ou uma frase, e ele registra o gasto, a
conta ou a task. O produto substitui uma planilha que falhou porque dependia de o dono parar para preenchê-la.

## Escopo

- Conversa pelo Telegram e pela interface, por texto, voz, foto e arquivo.
- Finanças: ganhos, gastos, contas a pagar, recorrentes, parcelas, limites, investimentos e fechamento do mês.
- Bancos pelo Open Finance, e extratos e faturas em arquivo.
- Tasks e eventos do Google Agenda.
- Avisos: resumo da manhã, prazos, fechamento do mês e gastos fora do esperado.
- Conectores ligados com as chaves do dono: Canvas, Gmail, Google Drive e GitHub.
- Interface para celular e computador, que funciona sem internet para consultar, lançar e deixar mensagens.

## Conteúdo

[Visão geral](overview.md) · [Glossário](glossary.md) · [Regras de negócio](business-rules.md) ·
[Questões abertas](open-questions.md)

Não há `permissions.md`: cada instância tem um único papel, o dono, que pode tudo.

## Requisitos

| ID | Nome | Prioridade | Status | Marco |
| --- | --- | --- | --- | --- |
| [FR-CHT-01](functional/chat.md#fr-cht-01) | Registrar por texto | Must | approved | M1 |
| [FR-CHT-02](functional/chat.md#fr-cht-02) | Registrar por foto ou arquivo | Must | approved | M1 |
| [FR-CHT-03](functional/chat.md#fr-cht-03) | Registrar por voz | Must | approved | M1 |
| [FR-CHT-04](functional/chat.md#fr-cht-04) | Avisar o que foi registrado | Must | approved | M1 |
| [FR-CHT-05](functional/chat.md#fr-cht-05) | Perguntar o que falta | Must | approved | M1 |
| [FR-CHT-06](functional/chat.md#fr-cht-06) | Consultar as finanças | Must | approved | M1 |
| [FR-CHT-07](functional/chat.md#fr-cht-07) | Conversar por texto na interface | Must | approved | M1 |
| [FR-CHT-08](functional/chat.md#fr-cht-08) | Enviar foto, arquivo e voz pela interface | Must | approved | M1 |
| [FR-CHT-09](functional/chat.md#fr-cht-09) | Deixar mensagem na fila | Must | approved | M1 |
| [FR-FIN-01](functional/finance.md#fr-fin-01) | Cadastrar contas e cartões | Must | approved | M1 |
| [FR-FIN-02](functional/finance.md#fr-fin-02) | Registrar lançamento na interface | Must | approved | M1 |
| [FR-FIN-03](functional/finance.md#fr-fin-03) | Corrigir ou excluir lançamento | Must | approved | M1 |
| [FR-FIN-04](functional/finance.md#fr-fin-04) | Categorizar sozinho | Must | approved | M1 |
| [FR-FIN-05](functional/finance.md#fr-fin-05) | Manter categorias | Must | approved | M1 |
| [FR-FIN-06](functional/finance.md#fr-fin-06) | Acompanhar contas a pagar | Must | approved | M1 |
| [FR-FIN-07](functional/finance.md#fr-fin-07) | Marcar conta como paga | Must | approved | M1 |
| [FR-FIN-08](functional/finance.md#fr-fin-08) | Dar baixa pelo banco | Must | approved | M2 |
| [FR-FIN-09](functional/finance.md#fr-fin-09) | Fechar o mês | Must | approved | M1 |
| [FR-FIN-10](functional/finance.md#fr-fin-10) | Ver o mês por categoria | Must | approved | M1 |
| [FR-FIN-11](functional/finance.md#fr-fin-11) | Registrar recorrentes | Must | approved | M1 |
| [FR-FIN-12](functional/finance.md#fr-fin-12) | Registrar parcelas | Must | approved | M1 |
| [FR-FIN-13](functional/finance.md#fr-fin-13) | Prever os próximos meses | Should | approved | M1 |
| [FR-FIN-14](functional/finance.md#fr-fin-14) | Definir limite por categoria | Must | approved | M1 |
| [FR-FIN-15](functional/finance.md#fr-fin-15) | Acompanhar investimentos | Must | approved | M2 |
| [FR-FIN-16](functional/finance.md#fr-fin-16) | Guardar o comprovante | Must | approved | M1 |
| [FR-FIN-17](functional/finance.md#fr-fin-17) | Consultar sem internet | Must | approved | M1 |
| [FR-FIN-18](functional/finance.md#fr-fin-18) | Lançar e cadastrar sem internet | Must | approved | M1 |
| [FR-BNK-01](functional/banks.md#fr-bnk-01) | Conectar bancos | Must | approved | M2 |
| [FR-BNK-02](functional/banks.md#fr-bnk-02) | Atualizar todo dia | Must | approved | M2 |
| [FR-BNK-03](functional/banks.md#fr-bnk-03) | Trazer o histórico | Must | approved | M2 |
| [FR-BNK-04](functional/banks.md#fr-bnk-04) | Importar extrato ou fatura | Must | approved | M2 |
| [FR-BNK-05](functional/banks.md#fr-bnk-05) | Unir registros repetidos | Must | approved | M2 |
| [FR-BNK-06](functional/banks.md#fr-bnk-06) | Reconhecer movimentos internos | Must | approved | M2 |
| [FR-TSK-01](functional/tasks.md#fr-tsk-01) | Criar task pela conversa | Must | approved | M3 |
| [FR-TSK-02](functional/tasks.md#fr-tsk-02) | Gerenciar tasks na interface | Must | approved | M3 |
| [FR-TSK-03](functional/tasks.md#fr-tsk-03) | Ver o que fazer | Must | approved | M3 |
| [FR-TSK-04](functional/tasks.md#fr-tsk-04) | Ver a agenda | Must | approved | M3 |
| [FR-TSK-05](functional/tasks.md#fr-tsk-05) | Criar evento pela conversa | Must | approved | M3 |
| [FR-TSK-06](functional/tasks.md#fr-tsk-06) | Alterar evento pela conversa | Must | approved | M3 |
| [FR-TSK-07](functional/tasks.md#fr-tsk-07) | Consultar tasks e agenda | Must | approved | M3 |
| [FR-NTF-01](functional/notifications.md#fr-ntf-01) | Resumo da manhã | Must | approved | M3 |
| [FR-NTF-02](functional/notifications.md#fr-ntf-02) | Lembrar de conta | Must | approved | M1 |
| [FR-NTF-03](functional/notifications.md#fr-ntf-03) | Lembrar de task | Must | approved | M3 |
| [FR-NTF-04](functional/notifications.md#fr-ntf-04) | Avisar o fechamento do mês | Must | approved | M1 |
| [FR-NTF-05](functional/notifications.md#fr-ntf-05) | Avisar mês recalculado | Must | approved | M1 |
| [FR-NTF-06](functional/notifications.md#fr-ntf-06) | Avisar limite | Must | approved | M1 |
| [FR-NTF-07](functional/notifications.md#fr-ntf-07) | Avisar cobrança repetida | Should | approved | M2 |
| [FR-NTF-08](functional/notifications.md#fr-ntf-08) | Avisar aumento de recorrente | Should | approved | M2 |
| [FR-CON-01](functional/connectors.md#fr-con-01) | Ligar conector | Must | approved | M2 |
| [FR-CON-02](functional/connectors.md#fr-con-02) | Avisar conector parado | Must | approved | M2 |
| [FR-CON-03](functional/connectors.md#fr-con-03) | Encontrar contas no Gmail | Must | approved | M4 |
| [FR-CON-04](functional/connectors.md#fr-con-04) | Aceitar conta do Gmail | Must | approved | M4 |
| [FR-CON-05](functional/connectors.md#fr-con-05) | Copiar comprovantes para o Drive | Should | approved | M4 |
| [FR-CON-06](functional/connectors.md#fr-con-06) | Trazer tasks do GitHub | Should | approved | M4 |
| [FR-CVS-01](functional/canvas.md#fr-cvs-01) | Trazer entregas | Must | approved | M4 |
| [FR-CVS-02](functional/canvas.md#fr-cvs-02) | Avisar nota nova | Should | approved | M4 |
| [FR-CVS-03](functional/canvas.md#fr-cvs-03) | Ver notas por matéria | Should | approved | M4 |
| [FR-CVS-04](functional/canvas.md#fr-cvs-04) | Repassar avisos dos professores | Should | approved | M4 |
| [FR-CVS-05](functional/canvas.md#fr-cvs-05) | Perguntar sobre os materiais | Could | approved | M4 |
| [FR-ACC-01](functional/access.md#fr-acc-01) | Entrar na interface | Must | approved | M1 |
| [FR-ACC-02](functional/access.md#fr-acc-02) | Atender só o dono no Telegram | Must | approved | M1 |
| [NFR-FUNC-01](non-functional/functional-suitability.md#nfr-func-01) | Acerto na leitura de documentos | Must | approved | M1 |
| [NFR-PERF-01](non-functional/performance-efficiency.md#nfr-perf-01) | Tempo de resposta da conversa | Must | approved | M1 |
| [NFR-PERF-02](non-functional/performance-efficiency.md#nfr-perf-02) | Tempo de abertura da interface | Should | approved | M1 |
| [NFR-INTR-01](non-functional/interaction-capability.md#nfr-intr-01) | Celular e computador | Must | approved | M1 |
| [NFR-INTR-02](non-functional/interaction-capability.md#nfr-intr-02) | Acessibilidade | Must | approved | M1 |
| [NFR-INTR-03](non-functional/interaction-capability.md#nfr-intr-03) | Português do Brasil | Must | approved | M1 |
| [NFR-REL-01](non-functional/reliability.md#nfr-rel-01) | Nenhuma mensagem perdida | Must | approved | M1 |
| [NFR-REL-02](non-functional/reliability.md#nfr-rel-02) | Nenhum registro em dobro | Must | approved | M1 |
| [NFR-REL-03](non-functional/reliability.md#nfr-rel-03) | Cópia de segurança | Must | approved | M1 |
| [NFR-SEC-01](non-functional/security.md#nfr-sec-01) | Credenciais protegidas | Must | approved | M2 |
| [NFR-SEC-02](non-functional/security.md#nfr-sec-02) | Conteúdo externo não dá ordens | Must | approved | M1 |
| [NFR-SEC-03](non-functional/security.md#nfr-sec-03) | Só o necessário vai para a IA | Must | approved | M1 |
| [NFR-SEC-04](non-functional/security.md#nfr-sec-04) | Acesso só de leitura | Must | approved | M2 |
| [NFR-SEC-05](non-functional/security.md#nfr-sec-05) | Tráfego cifrado | Must | approved | M1 |
| [NFR-FLEX-01](non-functional/flexibility.md#nfr-flex-01) | Instalar a própria instância | Should | approved | M1 |
