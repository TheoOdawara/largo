---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
  - docs/product/requirements/non-functional/security.md
---

# Riscos

As fontes dos limites de cada serviço estão nas
[restrições e premissas](../../product/requirements/overview.md). Nenhum risco tem issue aberta.

| Risco | Consequência | Marco |
| --- | --- | --- |
| Servidor HTTP e sessão escritos à mão, em uma interface aberta à internet | Uma falha neles expõe a vida financeira do dono, e a correção depende só do projeto. | M1 |
| Uma máquina e um executável só | Uma queda para a conversa, a interface e os avisos ao mesmo tempo. | M1 |
| Telegram guarda mensagens não recebidas por até 24 horas | Uma parada maior que isso perde mensagens. | M1 |
| Bot do Telegram baixa arquivos de até 20 MB | Um arquivo maior não entra pela conversa. | M1 |
| Gemini usa o conteúdo para melhorar os produtos quando o projeto está sem faturamento ativo | Os dados do dono deixam de cumprir o [requisito do que vai para a IA](../../product/requirements/non-functional/security.md#nfr-sec-03). | M1 |
| Acesso gratuito do Pluggy limitado ao próprio CPF e a 5 conexões | O sexto banco entra só por extrato em arquivo. | M2 |
| Pluggy não recebe ações, fundos imobiliários, ETFs nem Tesouro Direto do Bradesco | O total investido fica menor que o real. | M2 |
| Token de aluno do Canvas expira em até 30 dias | O dono renova o token todo mês, ou o conector para. | M4 |
| Instructure planeja aposentar os tokens gerados à mão, não antes de dezembro de 2027 | O conector do Canvas passa a precisar de OAuth. | M4 |
