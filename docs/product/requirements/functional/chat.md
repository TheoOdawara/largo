# Conversa

**Código da área:** `CHT`

O dono fala com o LARGO por um bot do Telegram. Manda texto, voz, foto ou arquivo, e o LARGO transforma a mensagem em registro, responde com o que entendeu e tira dúvidas sobre o que já está guardado.

<a id="fr-cht-01"></a>

## FR-CHT-01 — Registrar por texto

> Como dono, quero contar por mensagem o que gastei, recebi ou tenho a pagar, para não preencher formulário.

O sistema deve transformar uma mensagem de texto do dono em lançamento ou conta a pagar.

### Critérios de aceite

- **FR-CHT-01.1** — Dado o meio de pagamento padrão definido, quando o dono envia "mercado 84,90", então existe um gasto de R$ 84,90 com a data do dia, categoria de mercado e o meio de pagamento padrão.
- **FR-CHT-01.2** — Dada uma mensagem com dois gastos, quando o dono a envia, então cada gasto vira um lançamento.
- **FR-CHT-01.3** — Dada uma mensagem que cita data e cartão, quando o dono a envia, então o lançamento usa a data e o cartão citados.

| Atributo | Valor |
| --- | --- |
| Justificativa | A planilha antiga falhou porque dependia de o dono parar para preencher. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-cht-02"></a>

## FR-CHT-02 — Registrar por foto ou arquivo

> Como dono, quero mandar a foto da conta ou do comprovante, para que o LARGO anote por mim.

O sistema deve transformar a foto ou o PDF de um comprovante, nota ou boleto em lançamento ou conta a pagar.

### Critérios de aceite

- **FR-CHT-02.1** — Dada a foto de um boleto, quando o dono a envia, então existe uma conta a pagar com beneficiário, valor e vencimento do boleto.
- **FR-CHT-02.2** — Dada a foto de um comprovante de compra, quando o dono a envia, então existe um gasto com estabelecimento, valor e data do comprovante.
- **FR-CHT-02.3** — Dada uma foto que não mostra comprovante, nota nem boleto, quando o dono a envia, então nenhum registro é criado e o LARGO diz que não encontrou um.

| Atributo | Valor |
| --- | --- |
| Justificativa | É o uso que originou o produto: jogar a foto e o LARGO anotar. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-cht-03"></a>

## FR-CHT-03 — Registrar por voz

> Como dono, quero falar o gasto em uma mensagem de voz, para registrar na rua sem digitar.

O sistema deve tratar uma mensagem de voz do dono como a mensagem de texto de mesmo conteúdo.

### Critérios de aceite

- **FR-CHT-03.1** — Dada uma mensagem de voz em português dizendo "gastei trinta reais de almoço", quando o dono a envia, então existe um gasto de R$ 30,00 na categoria de alimentação.
- **FR-CHT-03.2** — Dada uma mensagem de voz sem fala reconhecível, quando o dono a envia, então nenhum registro é criado e o LARGO pede que repita.

| Atributo | Valor |
| --- | --- |
| Justificativa | Falar é mais rápido que digitar quando o gasto acontece. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-cht-04"></a>

## FR-CHT-04 — Avisar o que foi registrado

> Como dono, quero ver na hora o que o LARGO entendeu, para pegar um erro sem abrir a interface.

O sistema deve responder a cada registro criado pela conversa com os dados gravados e as opções de corrigir e desfazer.

### Critérios de aceite

- **FR-CHT-04.1** — Dado um registro que a regra [BR-09](../business-rules.md#br-09) manda gravar, quando ele é gravado, então a resposta mostra tipo, valor, data, categoria e meio de pagamento, quando o registro os tem.
- **FR-CHT-04.2** — Dada a resposta de um registro, quando o dono escolhe desfazer, então o registro deixa de existir e o LARGO confirma.
- **FR-CHT-04.3** — Dada a resposta de um registro, quando o dono escreve a correção, então o registro muda e a resposta mostra os dados novos.

| Atributo | Valor |
| --- | --- |
| Justificativa | O LARGO grava sem pedir ok, então o dono precisa ver e reverter com um toque. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-cht-05"></a>

## FR-CHT-05 — Perguntar o que falta

> Como dono, quero ser perguntado só quando falta algo essencial, para que o registro fique certo sem virar interrogatório.

O sistema deve perguntar ao dono, antes de gravar, o que a regra [BR-09](../business-rules.md#br-09) manda perguntar.

### Critérios de aceite

- **FR-CHT-05.1** — Dada a mensagem "paguei a farmácia", quando o dono a envia, então o LARGO pergunta o valor e só grava depois da resposta.
- **FR-CHT-05.2** — Dada uma pergunta sem resposta, quando o dono manda outra mensagem sobre outro assunto, então a nova mensagem é tratada e a pergunta continua pendente na interface.

| Atributo | Valor |
| --- | --- |
| Justificativa | Um registro com valor adivinhado estraga o fechamento do mês. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-cht-06"></a>

## FR-CHT-06 — Consultar as finanças

> Como dono, quero perguntar quanto gastei ou o que vence, para decidir sem abrir a interface.

O sistema deve responder a perguntas do dono sobre lançamentos, contas a pagar, limites e fechamento.

### Critérios de aceite

- **FR-CHT-06.1** — Dados os lançamentos de um mês, quando o dono pergunta quanto gastou com mercado naquele mês, então a resposta traz o mesmo total que a interface mostra e o período considerado.
- **FR-CHT-06.2** — Dada uma pergunta sobre um período sem lançamentos, quando o dono a envia, então a resposta diz que não há registros no período.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono quer saber exatamente quanto ganhou e gastou. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
