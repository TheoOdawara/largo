---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
  - docs/product/requirements/non-functional/security.md
---

# Riscos

Os limites do Telegram, do Pluggy, do Canvas e do Gemini têm a fonte nas
[restrições e premissas](../../product/requirements/overview.md). Nenhum risco tem issue aberta.

| Risco | Consequência | Marco |
| --- | --- | --- |
| Planos grátis da Vercel e do Supabase | Uma queda ou um limite estourado para a conversa, a interface e os avisos ao mesmo tempo. | M1 |
| Supabase grátis com [500 MB de banco e 1 GB de arquivos](https://supabase.com/pricing) | Com o espaço cheio, nada novo é gravado até o dono apagar arquivos ou pagar o plano. | M1 |
| Supabase grátis [pausa um projeto com pouco uso em 7 dias](https://supabase.com/docs/guides/platform/free-project-pausing) | O LARGO para até o dono reativar o projeto. Alguns acessos ao banco por dia costumam bastar para evitar. | M1 |
| Em repositório público, o GitHub [desliga rotinas agendadas após 60 dias sem atividade](https://docs.github.com/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) | A cópia de segurança para. O aviso de cópia atrasada é o que mostra isso ao dono. | M1 |
| Drizzle 1.0 em versão candidata | Uma atualização pode quebrar as consultas; por isso a versão é exata. | M1 |
| CI vermelho bloqueia só por convenção | Um merge por engano leva o erro à `main`. A publicação repete as verificações e para antes da migração. | M1 |
| Telegram guarda mensagens não recebidas por até 24 horas | Uma parada maior que isso perde mensagens. | M1 |
| Bot do Telegram baixa arquivos de até 20 MB | Um arquivo maior não entra pela conversa. | M1 |
| No iPhone e no Firefox, um site não envia nada com ele fechado | O que está na fila do aparelho só chega ao servidor quando o dono abre o LARGO com internet. | M1 |
| Gemini usa o conteúdo para melhorar os produtos quando o projeto está sem faturamento ativo | Os dados do dono deixam de cumprir o [requisito do que vai para a IA](../../product/requirements/non-functional/security.md#nfr-sec-03). | M1 |
| Acesso gratuito do Pluggy limitado ao próprio CPF e a 5 conexões | O sexto banco entra só por extrato em arquivo. | M2 |
| Pluggy não recebe ações, fundos imobiliários, ETFs nem Tesouro Direto do Bradesco | O total investido fica menor que o real. | M2 |
| Token de aluno do Canvas expira em até 30 dias | O dono renova o token todo mês, ou o conector para. | M4 |
| Instructure planeja aposentar os tokens gerados à mão, não antes de dezembro de 2027 | O conector do Canvas passa a precisar de OAuth. | M4 |
