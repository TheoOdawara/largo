# Acesso

**Código da área:** `ACC`

Cada instância do LARGO tem um único usuário, o dono. Só ele entra na interface, e só com ele o bot conversa.

<a id="fr-acc-01"></a>

## FR-ACC-01 — Entrar na interface

> Como dono, quero entrar com a minha identificação, para que só eu veja a minha vida financeira.

O sistema deve exigir que o dono se identifique antes de mostrar qualquer dado da interface.

**Critérios de aceite**

- **FR-ACC-01.1** — Dada uma pessoa não identificada, quando ela abre qualquer endereço da interface, então vê só a tela de entrada.
- **FR-ACC-01.2** — Dado o dono identificado, quando ele encerra a sessão, então precisa se identificar de novo.

| Atributo | Valor |
| --- | --- |
| Justificativa | A interface reúne dados bancários e fica acessível pela internet. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="fr-acc-02"></a>

## FR-ACC-02 — Atender só o dono no Telegram

> Como dono, quero que o bot ignore outras pessoas, para que ninguém leia nem registre nada por mim.

O sistema deve responder no Telegram somente à conta que o dono vinculou.

**Critérios de aceite**

- **FR-ACC-02.1** — Dada uma conta não vinculada, quando ela escreve ao bot, então não recebe dado nenhum e nada é registrado.
- **FR-ACC-02.2** — Dada a interface aberta, quando o dono vincula outra conta do Telegram, então a anterior deixa de ser atendida.

| Atributo | Valor |
| --- | --- |
| Justificativa | Qualquer pessoa no Telegram consegue escrever para um bot. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
