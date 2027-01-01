# Conectores

**Código da área:** `CON`

Cada serviço externo é um conector que o dono liga com as próprias chaves e desliga quando quiser. Gmail, Google Drive e GitHub alimentam ou recebem os registros do LARGO.

<a id="fr-con-01"></a>

## FR-CON-01 — Ligar conector

> Como dono, quero ligar só os serviços que uso, com as minhas chaves, para que a instância seja minha.

O sistema deve permitir ao dono ligar e desligar cada conector pela interface, com as credenciais dele.

### Critérios de aceite

- **FR-CON-01.1** — Dada uma instância nova, quando o dono abre os conectores, então todos estão desligados.
- **FR-CON-01.2** — Dada uma credencial inválida, quando o dono tenta ligar o conector, então ele continua desligado e a interface diz o que falhou.
- **FR-CON-01.3** — Dado um conector ligado, quando o dono abre os conectores, então vê se ele funciona e quando foi a última atualização.
- **FR-CON-01.4** — Dado um conector desligado, quando o dono usa o resto do LARGO, então nada falha por causa dele.

| Atributo | Valor |
| --- | --- |
| Justificativa | Cada pessoa usa as próprias chaves, e nem todos precisam do Canvas ou do GitHub. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-con-02"></a>

## FR-CON-02 — Avisar conector parado

> Como dono, quero saber quando um conector parou, para reconectar antes de faltar dado.

O sistema deve avisar o dono quando um conector ligado deixar de funcionar ou estiver a 3 dias de perder o acesso.

### Critérios de aceite

- **FR-CON-02.1** — Dada uma autorização vencida ou revogada, quando o LARGO tenta usá-la, então chega um aviso no Telegram com o nome do conector e o que fazer.
- **FR-CON-02.2** — Dado um conector parado, quando ele volta, então os dados do período parado são buscados.
- **FR-CON-02.3** — Dada uma credencial com validade conhecida, quando faltam 3 dias para ela expirar, então chega um aviso no Telegram com o nome do conector, a data e como renovar.

| Atributo | Valor |
| --- | --- |
| Justificativa | Uma conexão parada em silêncio deixa o mês errado sem o dono saber. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="fr-con-03"></a>

## FR-CON-03 — Encontrar contas no Gmail

> Como dono, quero que os boletos e comprovantes do e-mail sejam encontrados, para não caçar cobrança na caixa de entrada.

O sistema deve identificar, nos e-mails recebidos depois que o conector foi ligado, contas a pagar e comprovantes de compra.

### Critérios de aceite

- **FR-CON-03.1** — Dado um e-mail com boleto em anexo, quando ele chega, então em até 1 hora o dono recebe no Telegram o remetente, o valor e o vencimento.
- **FR-CON-03.2** — Dado um comprovante de compra, quando ele chega, então vira um gasto pelas regras [BR-06](../business-rules.md#br-06) e [BR-09](../business-rules.md#br-09).
- **FR-CON-03.3** — Dado um e-mail sem conta nem comprovante, quando ele chega, então nada é registrado.

| Atributo | Valor |
| --- | --- |
| Justificativa | Parte das cobranças do dono chega só por e-mail. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-con-04"></a>

## FR-CON-04 — Aceitar conta do Gmail

> Como dono, quero aceitar ou recusar cada conta vinda do e-mail, para não pagar um boleto falso.

O sistema deve criar a conta a pagar encontrada no Gmail só depois do aceite do dono, pela regra [BR-10](../business-rules.md#br-10).

### Critérios de aceite

- **FR-CON-04.1** — Dada uma conta encontrada, quando o dono aceita, então ela entra nas contas a pagar com o anexo guardado.
- **FR-CON-04.2** — Dada uma conta encontrada, quando o dono recusa, então nenhuma conta é criada e o mesmo e-mail não volta a ser oferecido.

| Atributo | Valor |
| --- | --- |
| Justificativa | Boleto falso por e-mail é um golpe comum. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-con-05"></a>

## FR-CON-05 — Copiar comprovantes para o Drive

> Como dono, quero ter os comprovantes em uma pasta minha do Drive, para acessá-los fora do LARGO.

O sistema deve copiar cada comprovante guardado para uma pasta do Google Drive do dono, separada por ano e mês.

### Critérios de aceite

- **FR-CON-05.1** — Dado o conector ligado, quando um comprovante é guardado, então a cópia aparece no Drive em até 1 hora.
- **FR-CON-05.2** — Dado um comprovante excluído no LARGO, quando o dono abre o Drive, então a cópia continua lá.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu o Google Drive como conector da primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |

<a id="fr-con-06"></a>

## FR-CON-06 — Trazer tasks do GitHub

> Como dono, quero ver no LARGO as issues e PRs atribuídos a mim, para ter o trabalho na mesma lista.

O sistema deve manter uma task para cada issue ou PR aberto atribuído ao dono no GitHub, pela regra [BR-11](../business-rules.md#br-11).

### Critérios de aceite

- **FR-CON-06.1** — Dada uma issue atribuída ao dono, quando passa 1 hora, então existe uma task com o título e o link dela.
- **FR-CON-06.2** — Dada uma issue fechada no GitHub, quando passa 1 hora, então a task está concluída.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono escolheu o GitHub como conector da primeira versão. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Should |
| Status | approved |
| Marco | M4 |
| Desde | v1.0.0 |
