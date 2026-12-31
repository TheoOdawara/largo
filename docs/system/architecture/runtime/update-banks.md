---
covers:
  - AGENTS.md
  - docs/product/requirements/business-rules.md
  - docs/product/requirements/functional/banks.md
  - docs/product/requirements/functional/connectors.md
  - docs/product/requirements/functional/notifications.md
---

# Atualizar os bancos

Os movimentos chegam ao menos uma vez por dia, sem o dono pedir. Cada um é comparado com o que já existe, para o
mesmo gasto não contar duas vezes. **Marco:** M2.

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
  participant X as Pluggy
  participant S as Servidor
  participant P as Banco
  participant T as Telegram
  actor D as Dono
  P-)S: chama a cada minuto (HTTPS)
  loop cada banco conectado
    S->>+X: pede contas, movimentos e investimentos (HTTPS)
    X-->>-S: dados novos ou erro de acesso
    alt acesso válido
      S->>+P: busca os registros próximos (SQL)
      P-->>-S: registros
      S->>S: aplica BR-02, BR-03, BR-04 e BR-06
      S->>+P: grava movimentos, uniões e baixas (SQL)
      P-->>-S: gravado
    else autorização vencida ou revogada
      S-)T: nome do conector e o que fazer (HTTPS)
      T-)D: aviso
    end
  end
  opt há dúvida, limite alcançado ou mês recalculado
    S-)T: perguntas e avisos (HTTPS)
    T-)D: perguntas e avisos
  end
```

1. O agendador do **banco** chama o **servidor**, que, na hora da atualização, pede ao **Pluggy** os dados novos de cada
   banco conectado. Na primeira conexão, pede todo o histórico que o banco entregar.
2. O **servidor** separa o que não é ganho nem gasto: pagamento de fatura
   ([BR-02](../../../product/requirements/business-rules.md#br-02)), transferência entre contas do dono
   ([BR-03](../../../product/requirements/business-rules.md#br-03)), aporte e resgate
   ([BR-04](../../../product/requirements/business-rules.md#br-04)).
3. Ele compara o restante com os registros próximos, pela
   [BR-06](../../../product/requirements/business-rules.md#br-06): une, mantém separado ou pergunta.
4. O **banco** guarda os movimentos, as uniões e as contas pagas pelo banco. Uma correção que o dono já fez
   continua valendo.
5. Com todos os bancos atualizados, o **dono** recebe as perguntas e os avisos. Vários lançamentos atrasados geram
   um só aviso de mês recalculado.

Uma autorização vencida para só o banco dela. O dono recebe o que fazer, e o servidor busca o período parado quando
o acesso volta.

O comportamento completo está em [bancos e extratos](../../../product/requirements/functional/banks.md).
