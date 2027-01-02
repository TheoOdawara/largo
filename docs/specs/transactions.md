# Lançar e ver o mês

> **Status:** publicada
> **Issue:** [#20](https://github.com/TheoOdawara/largo/issues/20)
> **Requisitos:** FR-FIN-01, FR-FIN-02, FR-FIN-03, FR-FIN-05, FR-FIN-09, FR-FIN-10, FR-FIN-17, FR-FIN-18, FR-ACC-01.3,
> FR-ACC-01.4, NFR-PERF-02

O dono registra gastos, ganhos e estornos na interface, corrige o que errou e vê quanto sobrou no mês e em que gastou.
Tudo isso funciona sem internet: o aparelho guarda os dados, e uma fila leva as mudanças ao servidor.

## Decisões

1. **Dados no aparelho:** as telas de dinheiro leem sempre do aparelho, com ou sem internet. A sincronização fala com o
   servidor por trás. Um caminho só evita um defeito que apareça apenas sem internet.
2. **Estorno:** é o terceiro tipo de lançamento, ao lado de gasto e ganho. Não aponta para a compra original, e quem
   lança escolhe a categoria.
3. **Transferência, pagamento de fatura e investimento:** não são lançados. Nenhum é ganho nem gasto, e o LARGO não
   mostra saldo de conta.
4. **Fatura gravada na compra:** o formulário calcula a fatura, e o dono pode trocá-la. O fechamento real varia de um
   mês para outro, e mudar os dias do cartão não pode mexer nos meses passados.
5. **Conflito entre aparelhos:** vale a última mudança de cada campo, pela hora do aparelho em que ela foi feita.
6. **Tudo muda sem internet:** lançamentos, categorias, contas e cartões entram na fila.
7. **Categoria de gasto ou de ganho:** cada categoria é de um dos dois. O estorno usa as de gasto.
8. **Conta e cartão são arquivados, nunca apagados:** saem do formulário, continuam nos lançamentos antigos e podem
   voltar.
9. **Biblioteca do IndexedDB:** `idb`, de 3 KB, que o service worker já traz. O Dexie tem consultas que quase não teriam
   uso, porque os dados do aparelho cabem na memória.
10. **Mês e Lançamentos separados:** tocar em um total ou em uma categoria abre a lista já filtrada.
11. **Resultado na cena de "Hoje":** os números ficam ao lado do samurai até o campo de texto chegar, no #22.

## Comportamento e regras

### Lançamento

1. **Tipos:** gasto, ganho e estorno. O estorno abate os gastos da categoria dele e não conta como ganho.
2. **Mês em que conta:** com cartão, o mês em que a fatura vence. Nos outros meios, o mês da data.
3. **Fatura calculada:** a compra feita antes do dia do fechamento entra na fatura que fecha naquele mês. A do próprio
   dia e as seguintes entram na próxima. Em um mês mais curto que o dia do fechamento, vale o último dia dele.
4. **Vencimento da fatura:** cai no mês do fechamento quando o dia do vencimento é maior que o do fechamento. Senão, cai
   no mês seguinte.
5. **Trocar a fatura:** o campo oferece a calculada, a anterior e a próxima. Mudar a data ou o cartão calcula de novo.
6. **Ganho:** entra em uma conta ou em dinheiro. Cartão não aparece nesse tipo.
7. **Salvar:** o lançamento aparece na hora. Se ele conta no mês aberto na tela ou a tela é "Hoje" e ele conta no mês
   atual, o aviso é "Lançamento salvo.". Senão, é "Salvo em fevereiro.", com o nome do mês e a ação "Ver", que o abre.
8. **Corrigir:** tocar em um lançamento abre o mesmo formulário preenchido, com "Excluir".
9. **Excluir:** vale na hora, sem confirmação, com o aviso "Lançamento excluído." e a ação "Desfazer". Ele continua no
   banco, escondido, para uma correção feita depois em outro aparelho poder trazê-lo de volta.

### Mês, Lançamentos e Hoje

10. **Totais:** "Gastou" é a soma dos gastos menos a dos estornos. "Ganhou" é a soma dos ganhos. "Sobrou" é o que ganhou
    menos o que gastou e, abaixo de zero, vira "Faltou" com o valor sem sinal.
11. **Por categoria:** "Mês" lista as categorias de gasto com valor no mês ou no anterior, da maior para a menor. Cada
    uma mostra o total, o do mês anterior, como "Antes 456,20", e a diferença: "24,95 a mais", "18,60 a menos" ou
    "Igual". A barra é o mês aberto, e o traço, o anterior.
12. **Abrir um total:** "Gastou", "Ganhou" e cada categoria levam a "Lançamentos" com o filtro correspondente. A soma da
    lista é igual ao total tocado.
13. **Lista:** os lançamentos vêm do dia mais novo para o mais antigo. Um dia com dois ou mais mostra o que foi gasto
    nele. O filtro tem "Tudo", "Gastos", que inclui os estornos, "Ganhos" e cada categoria.
14. **Trocar de mês:** as setas vão do mês mais antigo com lançamento ao mais novo, e o atual sempre aparece. O mês e o
    filtro ficam no endereço.
15. **Hoje:** mostra o resultado do mês atual, o que foi gasto na data de hoje e os 6 últimos lançamentos pela data. Um
    gasto de hoje no cartão entra em "Gastou hoje", mesmo que conte em outro mês.

### Categorias

16. **Lista inicial:** Moradia, Mercado, Transporte, Saúde, Educação, Lazer e Outros, de gasto; Salário e Outros, de
    ganho. Ícones e cores são os de [tokens](../product/design/tokens.md#categorias).
17. **Criar e editar:** nome, um dos 12 ícones e uma das 9 cores. O tipo é o do painel em que o dono tocou em "Nova" e
    não muda depois.
18. **Unir:** leva os lançamentos de uma para a outra, do mesmo tipo, e tira a primeira da lista. Pede confirmação e não
    se desfaz. Um lançamento que chega depois com a categoria antiga vai para a nova.
19. **Mesmo nome em dois aparelhos:** duas categorias iguais criadas sem internet viram uma só.

### Contas e cartões

20. **Meios de pagamento:** contas, cartões e "Dinheiro", que já vem pronto, não é editado nem arquivado. O tipo não muda
    depois de criado.
21. **Padrão:** o formulário começa com ele. É "Dinheiro" até o dono escolher outro, e volta a ser quando o padrão é
    arquivado. Se o padrão é um cartão, o ganho começa em "Dinheiro".
22. **Mudar os dias do cartão:** vale só para as compras novas.
23. **Arquivar:** tira do formulário na hora. "Trazer de volta" desfaz.
24. **Mesmo nome em dois aparelhos:** a segunda a chegar entra com um número, como "Nubank (2)", e nada se perde. O mesmo
    vale para uma categoria renomeada com o nome de outra.

### Aparelho, fila e conflito

25. **O que fica guardado:** o mês atual, os 12 anteriores, mais um só para a comparação, os meses futuros com fatura,
    todas as categorias, contas e cartões, e a fila.
26. **Mês mais antigo:** vem do servidor quando o dono o abre e não fica guardado. Sem internet, a tela diz "Este mês
    precisa de internet.".
27. **Não enviado:** a mudança que está na fila conta nos totais. Sem conexão ou depois de um envio que falhou, o
    lançamento mostra "Não enviado", e o topo da tela soma todas: "Sem conexão. 2 mudanças não enviadas.".
28. **Envio:** sai a cada mudança, ao abrir, ao voltar para o app e quando a internet volta, na ordem em que as mudanças
    foram feitas. Depois de uma falha, tenta de novo em 30 segundos e dobra a espera até 5 minutos.
29. **Receber:** nas mesmas horas, o aparelho busca o que mudou nos outros.
30. **Uma vez só:** cada mudança leva um número próprio, e o servidor guarda os que já aplicou.
31. **Campos que andam juntos:** no conflito, contam como um só tipo e categoria; data, meio de pagamento e fatura; ícone
    e cor; fechamento e vencimento. Os outros contam sozinhos.
32. **Exclusão no conflito:** é uma mudança como as outras. Uma correção feita depois dela traz o lançamento de volta.
33. **Hora adiantada:** uma mudança com hora no futuro vale com a hora em que chegou ao servidor. Entre duas na mesma
    hora, vale a de número maior.
34. **Mudança não aceita:** sai dos totais e aparece em um painel no topo de "Hoje", com o motivo, "Corrigir" e
    "Descartar". As outras da fila seguem.
35. **Uniões que se contradizem:** vale a que chega primeiro, e a outra não é aceita.
36. **Abas abertas:** uma mudança em uma aparece nas outras, e só uma envia a fila por vez.

### Sessão

37. **Sair com a fila vazia:** apaga do aparelho tudo o que o LARGO guardou.
38. **Sair com fila:** "Sair" e "Sair de todos" avisam antes quantas mudanças serão perdidas e pedem confirmação.
39. **Sessão encerrada por prazo ou por outro aparelho:** os dados são apagados, e a fila fica guardada sem aparecer. Ela
    é enviada quando o dono entra de novo nesse aparelho.
40. **30 dias sem contato com o servidor:** os dados são apagados na abertura seguinte, e a fila fica.
41. **Espaço cheio:** depois do primeiro lançamento, o app pede ao navegador que não apague os dados para liberar espaço.

### Interface

![Hoje, com conexão, sem conexão e com uma mudança não aceita](transactions/today.webp)

![Mês, no celular e no computador](transactions/month.webp)

![Lançamentos, com e sem filtro, e o formulário](transactions/transactions.webp)

![Contas e cartões, categorias e os formulários delas](transactions/settings.webp)

O menu do computador tem "Registrar", "Hoje", "Mês" e "Lançamentos" em "Dinheiro", e "Ajustes". O do celular tem "Hoje",
"Mês", "Registrar", "Lançamentos" e "Ajustes". "Contas e cartões" e "Categorias" abrem de "Ajustes".

| Campo | Tipo | Regra | Mensagem de erro |
| --- | --- | --- | --- |
| Tipo | Gasto, Ganho ou Estorno | Começa em Gasto. Trocar entre gasto e ganho limpa a categoria | |
| Valor | texto, com teclado numérico | De 0,01 a 9.999.999,99. Aceita "1.234,56", "84,9" e "84.90" | "Digite um valor de 0,01 a 9.999.999,99." |
| Descrição, opcional | texto | Até 100 caracteres. Vazia, a lista mostra o nome da categoria | "Use até 100 caracteres." |
| Categoria | seletor | Obrigatória, do tipo escolhido, em ordem alfabética, com "Outros" no fim | "Escolha a categoria." |
| Data | `date` | De 01/01/2000 até hoje, pelo dia do aparelho. Começa em hoje | "Use uma data de 01/01/2000 até hoje." |
| Pago com; no ganho, "Recebido em"; no estorno, "Devolvido em" | seletor | Obrigatório. Começa no padrão | |
| Fatura | seletor | Só com cartão | |
| Nome da categoria | texto | De 1 a 30 caracteres, sem repetir no mesmo tipo | "Digite um nome de até 30 caracteres." ou "Já existe uma categoria com esse nome." |
| Nome da conta ou do cartão | texto | De 1 a 30 caracteres, sem repetir, nem entre os arquivados | "Digite um nome de até 30 caracteres." ou "Já existe uma conta ou um cartão com esse nome." |
| Dia do fechamento e do vencimento | número | De 1 a 31, obrigatórios no cartão | "Digite um dia de 1 a 31." |

A comparação de nomes ignora acentos, maiúsculas e espaços nas pontas.

| Ação | Efeito | Mensagens |
| --- | --- | --- |
| "Salvar", no lançamento | Grava no aparelho e põe na fila | "Lançamento salvo." ou "Salvo em fevereiro.", com "Ver" |
| "Excluir" | Exclui e fecha o formulário | "Lançamento excluído.", com "Desfazer" |
| "Salvar", na categoria | Grava e, com outra categoria em "Unir a outra categoria", pede a confirmação | "Categoria salva." |
| "Unir" | Une as duas | Pergunta: "Unir Padaria a Mercado? Os lançamentos das duas ficam em Mercado, e isso não se desfaz." · Certo: "Categorias unidas." |
| "Salvar", na conta ou no cartão | Grava | "Conta salva." ou "Cartão salvo." |
| "Arquivar" | Move para "Arquivados" | "Nubank arquivado." |
| "Trazer de volta" | Devolve ao formulário | "Nubank voltou." |
| "Corrigir", na mudança não aceita | Abre o formulário com os dados dela. Salvar cria uma mudança nova no lugar | |
| "Descartar", na mudança não aceita | Apaga a mudança do aparelho | "Mudança descartada." |
| "Sair" com fila | Pede confirmação | "Há 3 mudanças não enviadas. Se você sair, elas serão perdidas.", com "Cancelar" e "Sair e perder" |

Os avisos com "Ver" e "Desfazer" somem após 6 segundos, como os sem ação.

| Estado | O que a tela mostra |
| --- | --- |
| Primeira abertura no aparelho | Os blocos de carregando, até os dados chegarem |
| Primeira abertura com falha | "Não foi possível buscar seus lançamentos." e "Tentar de novo" |
| Nenhum lançamento | "Hoje" com "Nada por aqui ainda" e "Seus lançamentos vão aparecer nesta tela." |
| Mês sem gasto | "Nenhum gasto em janeiro" e "O que você registrar aparece aqui por categoria." |
| Lista vazia | "Nenhum lançamento" e "O que contar neste mês aparece aqui." |

### Contrato

| Endereço | O que faz |
| --- | --- |
| `/month?month=2027-01` | "Mês". Sem o mês, abre o atual |
| `/transactions?month=2027-01&show=expense` | "Lançamentos". `show` é `expense`, `income` ou o id de uma categoria |
| `/settings/payment-methods` | "Contas e cartões" |
| `/settings/categories` | "Categorias" |
| `POST /api/changes` | Recebe a fila e aplica as mudanças |
| `GET /api/changes?since=<cursor>` | Entrega o que mudou depois do cursor. Sem `since`, entrega tudo o que o aparelho guarda |
| `GET /api/transactions?month=2024-03` | Entrega um mês mais antigo e o anterior a ele |

Todos exigem a sessão completa. As quatro telas abrem sem internet.

**Envio.** O corpo é `{ "changes": [...] }`, com 1 a 100 mudanças. Cada uma tem `id` (UUID), `changedAt` (instante em
ISO 8601), `type` e os dados. Uma correção leva só os campos que mudaram.

| `type` | Dados |
| --- | --- |
| `save_transaction` | `transactionId` e `kind`, `categoryId`, `amountCents`, `description`, `date`, `paymentMethodId`, `statementMonth` |
| `delete_transaction` | `transactionId` |
| `save_category` | `categoryId` e `kind`, `name`, `icon`, `color` |
| `merge_category` | `categoryId` e `targetId` |
| `save_payment_method` | `paymentMethodId` e `kind`, `name`, `closingDay`, `dueDay` |
| `archive_payment_method` | `paymentMethodId` e `archived` |
| `set_default_payment_method` | `paymentMethodId` |

A resposta é 200 com um resultado por mudança, na mesma ordem: `{ "id", "status": "applied" }` ou
`{ "id", "status": "rejected", "code", "detail" }`. Repetir uma mudança devolve o resultado da primeira vez.

| Código | Quando | Mensagem |
| --- | --- | --- |
| `date_in_future` | A data passa de amanhã no horário de Brasília. O dia de folga cobre outro fuso | "A data está no futuro." |
| `category_already_merged` | A categoria a unir já foi unida, ou a união formaria um ciclo | "Esta categoria já foi unida a outra." |
| `record_not_found` | A mudança cita um registro que não existe | "O registro não existe." |
| `invalid_change` | Qualquer outro dado fora das regras | "Os dados não foram aceitos." |

O pedido inteiro falha com 400 `invalid_request` quando o corpo não é uma lista de 1 a 100 mudanças, 401 `unauthorized`
sem sessão e 503 `database_unavailable` com o banco fora do ar. Em qualquer falha do pedido, a fila fica como está.

**Recebimento.** A resposta tem `transactions`, `categories`, `paymentMethods`, `removed`, com os ids que saem do
aparelho, `firstMonth`, o mês mais antigo com lançamento, e `cursor`.

**Gravação.** Cada mudança e o número dela em `applied_changes` entram na mesma transação. As gravações acontecem uma por
vez, com uma trava do Postgres, para o cursor nunca pular uma mudança que terminou fora de ordem.

### Dados

| Tabela | Colunas próprias | Garantias no banco |
| --- | --- | --- |
| `transactions` | `kind`, `amount_cents`, `description`, `category_id`, `payment_method_id`, `date`, `statement_month`, `month`, `created_at`, `deleted_at` | `kind` é `expense`, `income` ou `refund`; `amount_cents` de 1 a 999.999.999; `month` é calculada pelo banco a partir de `statement_month` ou de `date` |
| `categories` | `kind`, `name`, `icon`, `color`, `merged_into_id` | `kind` é `expense` ou `income`; nome único por tipo entre as não unidas |
| `payment_methods` | `kind`, `name`, `closing_day`, `due_day`, `archived_at`, `default_since` | `kind` é `account`, `card` ou `cash`; os dias existem só no cartão; um só `cash`; nome único |
| `applied_changes` | `id`, `code`, `received_at` | `id` único. `code` fica vazio na mudança aplicada |

As três primeiras têm também `id`, criado no aparelho, `changed_at`, com a hora da última mudança de cada grupo de campos,
e `revision`, o número crescente que serve de cursor. O padrão é o meio de pagamento com o `default_since` mais novo. Se
ele estiver arquivado, é "Dinheiro". A lista inicial de categorias e "Dinheiro" entram pela migração.

### Impacto no sistema

- **Requisitos:** o FR-FIN-18 passa a incluir categorias, contas e cartões; o FR-FIN-01, a correção e o arquivamento; e
  "Lançamento", no glossário, o estorno. Entram pelo `/tightship:requirements` antes da etapa 1.
- **[Interface](../system/architecture/building-blocks/interface.md):** as telas de dinheiro leem do aparelho e gravam
  pela fila, e não por `load` e formulário. A regra de dinheiro continua em função pura, que agora roda também no
  navegador.
- **[Servidor](../system/architecture/building-blocks/server.md):** os endereços da sincronização.
- **[Fila e avisos](../system/architecture/concepts/queue-and-scheduling.md):** a fila do aparelho, diferente da fila das
  mensagens.
- **[Segurança](../system/architecture/concepts/security.md#o-que-fica-no-aparelho):** o aparelho passa a guardar até 14
  meses de finanças, legíveis por quem o desbloqueia.
- **[Riscos](../system/architecture/risks.md):** no Safari, sem instalar o app, o navegador
  [apaga os dados do site após 7 dias de uso sem visita](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/),
  e a fila não enviada vai junto.
- **Modelo de dados:** nasce `docs/system/data-model/`, com as quatro tabelas.
- **[Componentes](../product/design/components.md):** seletor de opções, troca de mês, barra de comparação, ícones de
  cartão, conta e dinheiro, aviso com ação que some sozinho e o menu novo.
- **[Mapa da documentação](../README.md):** aponta só para a spec do login e passa a citar também esta.
- **`AGENTS.md`:** a pasta `src/lib/sync/` e a regra do ESLint que separa o cálculo de dinheiro do banco, da rede e do
  SvelteKit.

## Fora do escopo

- **Parcelas, recorrentes e lançamentos com data futura:** #25.
- **Escrever o lançamento em texto e categoria automática:** #22.
- **Limite por categoria:** #26.
- **Cópia de segurança:** #21.
- **Ligar o estorno à compra:** entra se fizer falta, como um campo opcional.
- **Busca por texto e saldo das contas:** nenhum requisito pede.

## Critérios de aceite

### 1. A compra no cartão cai na fatura certa

```gherkin
Dado um cartão com fechamento no dia 25 e vencimento no dia 5
Quando o dono registra uma compra de 20 de janeiro nele
Então a fatura calculada é a de fevereiro, e a compra conta em fevereiro
E uma compra de 25 de janeiro conta em março
E, com fechamento no dia 31, uma compra de 28 de fevereiro entra na fatura que fecha em março
```

### 2. O dono troca a fatura

```gherkin
Dada uma compra com fatura calculada para fevereiro
Quando o dono escolhe março
Então ela conta em março
E mudar depois os dias do cartão não altera essa compra
```

### 3. O dono registra um gasto

```gherkin
Dado o formulário com valor, data, categoria e meio de pagamento
Quando o dono salva
Então o lançamento aparece no mês em que conta
E, se esse mês não é o da tela, o aviso diz o nome dele e "Ver" o abre
```

### 4. O formulário recusa um dado errado

```gherkin
Dado o formulário com valor 0, sem categoria e com a data de amanhã
Quando o dono salva
Então cada campo mostra a mensagem dele
E nada é gravado, e o que foi digitado continua na tela
```

### 5. O estorno abate a categoria

```gherkin
Dado um mês com R$ 500,00 gastos em Mercado
Quando o dono registra um estorno de R$ 80,00 em Mercado no mesmo mês
Então Mercado e "Gastou" caem R$ 80,00
E "Ganhou" não muda
```

### 6. O dono corrige um lançamento

```gherkin
Dado um lançamento no mês aberto
Quando o dono muda o valor e a categoria
Então os totais do mês e das duas categorias mudam junto
```

### 7. O dono exclui e desfaz

```gherkin
Dado um lançamento no mês aberto
Quando o dono toca em "Excluir"
Então ele sai da lista e dos totais
E "Desfazer" o devolve como estava
```

### 8. Cada total abre os lançamentos que o formam

```gherkin
Dado um mês com gastos, ganhos e um estorno
Quando o dono toca em "Gastou", em "Ganhou" ou em uma categoria
Então vê só os lançamentos daquele total
E a soma deles é igual ao total
```

### 9. O mês é comparado com o anterior

```gherkin
Dados dois meses com lançamentos
Quando o dono abre o mais recente
Então cada categoria mostra o total dos dois e a diferença
E uma categoria que só existe no anterior também aparece
```

### 10. O dono cuida das categorias

```gherkin
Dada uma instância nova
Quando o dono abre "Categorias"
Então encontra sete de gasto e duas de ganho
E pode criar uma e renomear outra
E um nome repetido no mesmo tipo mostra "Já existe uma categoria com esse nome."
```

### 11. O dono une duas categorias

```gherkin
Dadas Padaria e Mercado, com lançamentos
Quando o dono confirma unir Padaria a Mercado
Então os lançamentos das duas ficam em Mercado, e Padaria sai da lista
E um lançamento em Padaria que outro aparelho tinha na fila chega em Mercado
```

### 12. O padrão preenche o formulário

```gherkin
Dado o Nubank como padrão
Quando o dono abre "Registrar"
Então "Pago com" já vem com Nubank
E, com o Nubank arquivado, vem com "Dinheiro"
```

### 13. O dono arquiva um cartão

```gherkin
Dado um cartão com lançamentos
Quando o dono o arquiva
Então ele sai do formulário e os lançamentos antigos mantêm o nome dele
E "Trazer de volta" o devolve ao formulário
```

### 14. O dono consulta sem internet

```gherkin
Dado o aparelho sem internet
Quando o dono abre o mês atual ou um dos 12 anteriores
Então vê os lançamentos, os totais e a comparação da última conexão, já com a fila
E um mês mais antigo mostra "Este mês precisa de internet."
```

### 15. O dono muda sem internet

```gherkin
Dado o aparelho sem internet
Quando o dono cria, corrige e exclui lançamentos, cria uma categoria e cadastra um cartão
Então tudo muda na hora, e o topo diz quantas mudanças não foram enviadas
E, quando a internet volta com o LARGO aberto, elas são enviadas na ordem e o aviso some
```

### 16. Dois aparelhos mudam o mesmo lançamento

```gherkin
Dado um lançamento de R$ 80,00 em Mercado, nos dois aparelhos
Quando um muda o valor para R$ 90,00 às 10h, sem internet, e o outro muda a categoria para Lazer às 11h
Então, depois que os dois se conectam, ele tem R$ 90,00 e está em Lazer nos dois
E, se os dois mudaram o valor, vale o das 11h
E, se um o excluiu às 10h e o outro o corrigiu às 11h, ele volta
```

### 17. A mesma mudança chega duas vezes

```gherkin
Dada uma mudança que o servidor aplicou, com a resposta perdida no caminho
Quando o aparelho a envia de novo
Então o servidor devolve o primeiro resultado
E existe um lançamento só
```

### 18. O mesmo nome nasce em dois aparelhos

```gherkin
Dados dois aparelhos sem internet
Quando cada um cria a categoria Pet e o cartão Inter, e lança com eles
Então, depois que se conectam, existe uma Pet só, com os lançamentos dos dois
E os cartões são "Inter" e "Inter (2)", cada um com os próprios lançamentos
```

### 19. Uma mudança não é aceita

```gherkin
Dada uma fila com uma união que o servidor recusa e um gasto válido
Quando ela é enviada
Então o gasto é gravado
E "Hoje" mostra "1 mudança não foi aceita" com o motivo, "Corrigir" e "Descartar"
```

### 20. O dono sai com fila

```gherkin
Dado um aparelho com 3 mudanças na fila
Quando o dono toca em "Sair"
Então vê "Há 3 mudanças não enviadas. Se você sair, elas serão perdidas."
E "Sair e perder" apaga do aparelho os dados e a fila
E "Cancelar" mantém tudo
```

### 21. A sessão termina com fila

```gherkin
Dado um aparelho com mudanças na fila e a sessão encerrada por prazo ou por outro aparelho
Quando o app fala com o servidor
Então os dados são apagados, e a entrada aparece sem citar a fila
E, quando o dono entra de novo, as mudanças são enviadas
E, depois de 30 dias sem contato com o servidor, abrir o app apaga os dados e mantém a fila
```

### 22. Duas abas ficam iguais

```gherkin
Dado o LARGO aberto em duas abas
Quando o dono registra um gasto em uma
Então ele aparece na outra
E o servidor recebe a mudança uma vez
```

### 23. Alguém sem sessão chama a sincronização

```gherkin
Dada uma pessoa sem sessão
Quando ela chama /api/changes ou /api/transactions
Então recebe 401 e nenhum dado
```

### 24. O mês abre rápido

```gherkin
Dados 5 anos de lançamentos, 100 por mês, e uma conexão 4G simulada
Quando a tela do mês é aberta 20 vezes em largura de celular
Então o conteúdo principal aparece em até 2,5 segundos em pelo menos 15 delas
```

### 25. As telas são acessíveis e cabem em toda largura

```gherkin
Dada cada tela e cada formulário deste épico, nos dois temas
Quando são conferidos em 360, 820, 1440 e 1920 px
Então a verificação automática aponta 0 violação A ou AA
E não há rolagem horizontal da página
E toda função pode ser usada só com o teclado
```

### 26. A primeira abertura falha

```gherkin
Dado um aparelho em que o dono acabou de entrar, ainda sem dados guardados
Quando a busca dos dados falha
Então a tela mostra "Não foi possível buscar seus lançamentos." e "Tentar de novo"
E "Tentar de novo" mostra os lançamentos quando o servidor responde
```

## Plano de execução

| Etapa | Issue | Título | Escopo | Pronta quando | Depois de |
| --- | --- | --- | --- | --- | --- |
| 1 | [#41](https://github.com/TheoOdawara/largo/issues/41) | Sincronizar com o servidor | As quatro tabelas e a lista inicial, a fatura calculada, o mês em que conta, a aplicação de cada mudança com os conflitos, `/api/changes`, `/api/transactions` e a regra do ESLint | Testes sem banco no cenário 1; testes de banco nos cenários 11, 16, 17, 18 e 19, na parte do servidor; cenário 23 | — |
| 2 | [#42](https://github.com/TheoOdawara/largo/issues/42) | Registrar e ver os lançamentos | Dados e fila no aparelho, envio, abas, "Registrar", "Lançamentos", corrigir, excluir, seletor de opções, troca de mês, menu e avisos | Cenários 3, 4, 6, 7, 17, 22, 25 e 26; no 15, os lançamentos | 1 |
| 3 | [#43](https://github.com/TheoOdawara/largo/issues/43) | Cadastrar contas e cartões | "Contas e cartões", o padrão, o arquivamento e o campo da fatura | Cenários 1, 2, 12, 13 e 25 na tela; no 15, o cartão | 2 |
| 4 | [#44](https://github.com/TheoOdawara/largo/issues/44) | Manter categorias | "Categorias", criar, editar e unir | Cenários 10, 11 e 25; no 15, a categoria | 3 |
| 5 | [#45](https://github.com/TheoOdawara/largo/issues/45) | Ver o mês e hoje | Totais, comparação, filtros a partir dos totais, a cena de "Hoje" e os meses mais antigos | Cenários 5, 8, 9, 14 e 25 | 4 |
| 6 | [#46](https://github.com/TheoOdawara/largo/issues/46) | Proteger a fila e medir | Mudança não aceita, saída com fila, sessão encerrada, 30 dias, medição de abertura e documentação | Cenários 15, 16, 18 a 21, 24 e 25, pela tela. Depois do merge, o dono lança em modo avião no celular e a fila sai quando a internet volta | 5 |
