---
covers:
  - AGENTS.md
  - docs/product/requirements/functional/notifications.md
  - docs/product/requirements/functional/finance.md
---

# Avisar que uma conta vai vencer

O LARGO procura o dono antes do vencimento, e o dono marca a conta como paga na própria mensagem. **Marco:** M1.

```mermaid
---
config:
  theme: base
  themeCSS: "& { background-color: #FFFFFF; }"
  themeVariables:
    primaryColor: "#FFFFFF"
    primaryTextColor: "#111827"
    primaryBorderColor: "#111827"
    lineColor: "#111827"
    secondaryColor: "#F3F4F6"
    tertiaryColor: "#FFFFFF"
    noteBkgColor: "#F3F4F6"
    noteBorderColor: "#111827"
    edgeLabelBackground: "#FFFFFF"
    activationBkgColor: "#FFFFFF"
    activationBorderColor: "#111827"
    useGradient: false
    dropShadow: none
---
sequenceDiagram
  participant P as Banco
  participant S as Servidor
  participant T as Telegram
  actor D as Dono
  P-)S: chama a cada minuto (HTTPS)
  S->>+P: busca as contas a avisar (SQL)
  P-->>-S: contas abertas
  loop cada conta
    S-)T: beneficiário, valor e marcar como paga (HTTPS)
    T-)D: aviso
  end
  opt o dono marca como paga
    D-)T: marcar como paga
    T-)S: escolha do dono (HTTPS)
    S->>+P: grava o gasto e a conta paga (SQL)
    P-->>-S: gravado
    S-)T: confirmação (HTTPS)
    T-)D: confirmação
  end
```

1. O agendador do **banco** chama o **servidor** a cada minuto. O servidor vê a hora pelo relógio, que entra por
   interface.
2. Ele busca no **banco** as contas abertas que chegaram à antecedência que o dono definiu, como 2 dias antes do
   vencimento. Uma conta paga ou já avisada não entra na busca.
3. O **servidor** manda um aviso por conta ao **Telegram**, com beneficiário, valor e a opção de marcar como paga.
4. Quando o **dono** a escolhe, o **servidor** grava o gasto com a data do pagamento e o liga à conta.

Os outros avisos com horário seguem os passos 1 a 3, com outra busca. A lista está em
[Fila e avisos](../concepts/queue-and-scheduling.md#agendador), e os critérios, em
[avisos](../../../product/requirements/functional/notifications.md).
