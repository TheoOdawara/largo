# Visão geral

## Partes interessadas

| Parte | Interesse |
| --- | --- |
| Dono | Registrar sem esforço e saber exatamente quanto ganhou, quanto gastou e o que tem a fazer. |
| Quem faz um fork | Ter a própria instância, com as próprias chaves, sem alterar o código. |

## Ambiente de operação

- Cada pessoa tem a própria instância, com um único usuário.
- A conversa acontece em um bot do Telegram criado pelo dono e na interface.
- A interface é um site, usado no celular e no computador, com ou sem internet.
- A instância dorme sem uso e acorda com um acesso, uma mensagem ou o horário de um aviso.

## Marcos

| Marco | O que o dono passa a ter |
| --- | --- |
| M1 | Finanças pelo Telegram e pela interface: registro por texto, foto e voz, uso sem internet e fechamento do mês. |
| M2 | Bancos conectados, extratos e faturas em arquivo, e investimentos. |
| M3 | Tasks, Google Agenda e resumo da manhã. |
| M4 | Canvas, Gmail, Google Drive e GitHub. |

## Restrições

| Restrição | Fonte |
| --- | --- |
| O acesso gratuito aos bancos pelo Pluggy Passport vale para as contas do próprio CPF, em uso pessoal, com até 5 conexões. | [Pluggy Passport](https://www.pluggy.ai/meu-pluggy) |
| Um bot do Telegram baixa arquivos de até 20 MB, e o Telegram guarda mensagens não recebidas por até 24 horas. | [Telegram Bot API](https://core.telegram.org/bots/api) |
| No iPhone e no Firefox, um site não envia nada com ele fechado. A fila só sai do aparelho com o LARGO aberto. | [Can I use](https://caniuse.com/background-sync) |
| O token do Canvas gerado à mão serve só para quem o gerou. Um aplicativo com vários usuários precisa de OAuth. | [Canvas API](https://canvas.wisc.edu/doc/api/file.oauth.html) |
| O token de um aluno no Canvas expira em até 30 dias. | [Instructure](https://community.canvaslms.com/t5/The-Product-Blog/Strengthening-Security-in-Canvas-Updates-to-User-Access-Token/ba-p/660299) |
| A Instructure planeja aposentar os tokens gerados à mão, não antes de dezembro de 2027. | [Instructure](https://community.instructure.com/en/instructure/discussion/667667/security-first-api-access-our-plans-to-move-beyond-user-generated-access-tokens) |
| Na cota gratuita da API do Gemini, o Google usa o conteúdo enviado para melhorar os produtos dele. Com faturamento ativo no projeto, não usa. | [Termos da API do Gemini](https://ai.google.dev/gemini-api/terms) |
| O modo pessoal do Google atende só a conta que criou o projeto, sem verificação do app e sem o acesso expirar em 7 dias. | [Google Cloud](https://support.google.com/cloud/answer/15549945?hl=en) |

## Premissas e dependências

- O dono tem conta no Telegram e no Pluggy Passport.
- O provedor de IA é o Gemini, com a chave do dono em um projeto com faturamento ativo. Ele lê textos, fotos,
  arquivos e mensagens de voz.
- O M2 é verificado com Bradesco, Itaú e Nubank. Os três entregam
  [contas, cartões e investimentos](https://docs.pluggy.ai/docs/open-finance-institutions-coverage) pelo Pluggy.
- Os tipos de investimento variam por banco. O Pluggy ainda não recebeu do Bradesco
  [ações, fundos imobiliários, ETFs nem Tesouro Direto](https://docs.pluggy.ai/docs/investments-open-finance-coverage).
- O histórico de cada banco vai até onde o Open Finance o entregar.
- A baixa automática de contas ([FR-FIN-08](functional/finance.md#fr-fin-08)) depende dos movimentos bancários
  do M2. No M1, o dono marca a conta como paga.
- O resumo da manhã ([FR-NTF-01](functional/notifications.md#fr-ntf-01)) depende das tasks e da agenda, e por
  isso entra no M3.
