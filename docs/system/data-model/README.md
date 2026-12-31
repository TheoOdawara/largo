# Modelo de dados

O que o LARGO guarda, em conceitos. Os nomes são os do
[glossário](../../product/requirements/glossary.md), e onde cada dado fica está em [armazenamento](storage.md).

![Modelo conceitual do LARGO](diagrams/conceptual.drawio.svg)

| Entidade | O que é | Marco |
| --- | --- | --- |
| Lançamento | Um ganho ou um gasto, realizado ou previsto | M1 |
| Meio de pagamento | Conta, cartão ou dinheiro vivo | M1 |
| Fatura | A cobrança mensal de um cartão | M1 |
| Categoria | O assunto de um lançamento, com o limite mensal | M1 |
| Compra parcelada | A compra que se divide em um lançamento por fatura | M1 |
| Recorrente | O ganho ou gasto que se repete em intervalo fixo | M1 |
| Conta a pagar | A cobrança com valor e vencimento | M1 |
| Comprovante | A foto ou o arquivo original de um registro | M1 |
| Mensagem | O que o dono mandou pelo Telegram | M1 |
| Pergunta | O que o LARGO precisa saber antes de gravar ou unir um registro | M1 |
| Movimento | A entrada ou saída que um banco ou extrato informou | M2 |
| Investimento | A posição de um investimento em uma data | M2 |
| Conector | A ligação com um serviço externo, com a credencial cifrada | M2 |
| Task | Algo que o dono precisa fazer | M3 |

Os eventos ficam no Google Agenda. O modelo físico e os padrões de acesso entram com as primeiras tabelas.

## Invariantes

- Um lançamento tem uma categoria da lista do dono
  ([FR-FIN-04](../../product/requirements/functional/finance.md#fr-fin-04)).
- Uma mensagem gera um só conjunto de registros, mesmo entregue mais de uma vez
  ([NFR-REL-02](../../product/requirements/non-functional/reliability.md#nfr-rel-02)).
- O mesmo fato conta uma vez, seja qual for o número de origens
  ([BR-06](../../product/requirements/business-rules.md#br-06)).
- Dois lançamentos que o dono separou não se unem de novo
  ([FR-BNK-05](../../product/requirements/functional/banks.md#fr-bnk-05)).
- Um registro com pergunta de união sem resposta fica fora dos totais
  ([BR-06](../../product/requirements/business-rules.md#br-06)).
- Uma conta paga tem um gasto ligado a ela
  ([FR-FIN-07](../../product/requirements/functional/finance.md#fr-fin-07)).
- As parcelas de uma compra somam o valor total dela
  ([FR-FIN-12](../../product/requirements/functional/finance.md#fr-fin-12)).
- Excluir um comprovante mantém o registro
  ([FR-FIN-16](../../product/requirements/functional/finance.md#fr-fin-16)).
- A correção do dono vale sobre a atualização do banco
  ([FR-FIN-03](../../product/requirements/functional/finance.md#fr-fin-03)).
- Unir duas categorias leva os lançamentos das duas para uma só
  ([FR-FIN-05](../../product/requirements/functional/finance.md#fr-fin-05)).

O mês em que um lançamento conta e a situação de uma conta a pagar são calculados pelas
[regras de negócio](../../product/requirements/business-rules.md), a partir das datas.

## Estados da conta a pagar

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
stateDiagram-v2
  direction LR
  state "Sem pagamento" as SP {
    direction LR
    [*] --> Aberta
    Aberta --> Vencida: when (hoje > vencimento)
  }
  [*] --> SP: registrar
  SP --> Paga: pagar / criar o gasto
  Paga --> SP: desfazer o pagamento / excluir o gasto
  SP --> [*]: desfazer o registro
```

- **Aberta** e **vencida** diferem só pela data: sem pagamento, a conta fica vencida no dia seguinte
  ao do vencimento.
- **Pagar** é do dono no M1, pela conversa ou pela interface. No M2, o pagamento que chega do banco também dá baixa,
  quando a [BR-06](../../product/requirements/business-rules.md#br-06) o une à conta.
- **Desfazer o pagamento** devolve a conta para aberta, ou para vencida se a data já passou.
