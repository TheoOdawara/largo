---
covers:
  - AGENTS.md
  - docs/product/requirements/business-rules.md
  - docs/product/requirements/functional/chat.md
  - docs/product/requirements/functional/finance.md
---

# Registrar por foto

O dono manda a foto de um boleto ou de um comprovante, e ela vira uma conta a pagar ou um gasto. Texto e voz seguem
o mesmo caminho, sem o arquivo no R2 no caso do texto. **Marco:** M1.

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
  actor D as Dono
  participant T as Telegram
  participant S as Servidor
  participant G as Gemini
  participant R as Comprovantes (R2)
  participant P as PostgreSQL
  D-)T: foto
  T-)S: mensagem com a foto (HTTPS)
  break conta não vinculada ou mensagem repetida
    S->>S: descarta
  end
  S->>S: põe na fila
  S->>+T: baixa a foto (HTTPS)
  T-->>-S: arquivo
  S->>+G: foto a ler (HTTPS)
  G-->>-S: dados lidos
  S->>S: aplica a BR-09
  alt dados completos e sem dúvida
    S->>+R: grava o arquivo (S3)
    R-->>-S: gravado
    S->>+P: grava o registro, o caminho e o hash (SQL)
    P-->>-S: gravado
    S-)T: o que gravou, com corrigir e desfazer (HTTPS)
  else falta um dado ou a leitura é duvidosa
    S->>+P: guarda a pergunta pendente (SQL)
    P-->>-S: guardada
    S-)T: pergunta (HTTPS)
  else não há comprovante, nota nem boleto
    S-)T: avisa que não encontrou (HTTPS)
  end
  T-)D: resposta
```

1. O **dono** manda a foto ao bot, e o **Telegram** a entrega ao **servidor**.
2. O **servidor** descarta a mensagem de uma conta não vinculada e a que já recebeu. As outras vão para a fila.
3. Da fila, o **servidor** baixa a foto do Telegram e a envia ao **Gemini**, que devolve o que leu.
4. As regras do **servidor** decidem entre gravar e perguntar, pela
   [BR-09](../../../product/requirements/business-rules.md#br-09).
5. Para gravar, o **servidor** põe o arquivo em **Comprovantes** e só depois grava o registro no **PostgreSQL**, com
   o caminho e o hash do arquivo.
6. O **dono** recebe o que foi gravado, com as opções de corrigir e desfazer.

Quando falta um dado, a pergunta fica pendente na interface até o dono responder. Quando a leitura passa de 30
segundos, o servidor avisa que o arquivo está sendo lido.

O comportamento completo está em [conversa](../../../product/requirements/functional/chat.md).
