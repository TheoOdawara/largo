# Fundação

> **Status:** publicada
> **Issue:** [#3](https://github.com/TheoOdawara/largo/issues/3)
> **Requisitos:** prepara NFR-INTR-01.1, NFR-INTR-01.2, NFR-INTR-02.1, NFR-INTR-02.2 e NFR-INTR-03.1; nenhum fica
> concluído aqui

O projeto passa a subir com um comando na máquina de quem desenvolve, com verificações que bloqueiam o merge, o
design system e um app instalável que abre sem internet. É a base dos outros épicos do M1. Nada é publicado nesta
entrega.

## Decisões

### Stack

1. **Repositório:** monorepo com Turborepo e workspaces do Bun: `apps/web/`, `apps/api/` e `e2e/`. O Turborepo só refaz
   a tarefa cujas entradas mudaram.
2. **Bun 1.5.0** na máquina, no CI e na produção. Lint, formatação, checagem de tipos, testes, empacotamento e
   navegador dos testes e2e são os do próprio Bun.
3. **Front:** HTML, CSS e TypeScript, sem framework e sem Vite, empacotados com `bun build`.
4. **API:** Elysia 2, com o plugin AOT no build. O front chama a API pelo Eden, que usa os tipos dela.
5. **Banco:** PostgreSQL 17 em todos os ambientes, com Prisma 8 para o contrato, as consultas e as migrações. Em
   produção, o Supabase é usado só como PostgreSQL.
6. **Validação:** Zod completo, para o que entra na API, nos formulários e nas variáveis de ambiente. Não há biblioteca
   de formulário: o navegador cuida de campos, envio e foco.
7. **Versões exatas** no `package.json` e no lockfile, entre elas Elysia 2.0.0-rc.13, Eden 2.0.0-rc.2, Prisma 8.0.2,
   `@prisma/orm-postgres` 8.0.1, Zod 4.6.7 e axe-core 4.14.1.

### Front

8. **Componentes:** botão, campo e painel são HTML nativo com CSS. Custom Element só onde há comportamento, com HTML,
   CSS e TypeScript em arquivos próprios.
9. **Tokens:** propriedades CSS em `apps/web/src/styles/tokens.css`, em duas camadas. Os primitivos dizem o que a cor é;
   os papéis dizem para que ela serve. Componente só lê papéis.
10. **Padrão de código:** o da amostra em `docs/specs/foundation/sample/`, descrito em [Padrão do front](#padrao-do-front).
11. **Marca:** samurai de armadura índigo, logo em Dela Gothic One com o kabuto, texto em Gabarito e laranja como cor de
    ação. No tema escuro, o samurai vira o samurai das sombras.
12. **Tema escuro:** cinza-azulado, nunca quase preto.
13. **Avisos** aparecem no topo da tela, nunca embaixo.

### Offline

14. **Nesta entrega,** o app é instalável, abre sem internet com o último dado visto e avisa quando há versão nova. A
    escrita sem internet entra com os lançamentos, na [#5](https://github.com/TheoOdawara/largo/issues/5).
15. **Service worker próprio,** em TypeScript, empacotado pelo Bun, sem Workbox.

### Entrega

16. **Quatro PRs em sequência:** projeto na máquina, verificações, design system, instalação e offline. As verificações
    vêm antes dos componentes para valer desde o primeiro.

## Comportamento e regras

### Projeto na máquina

1. **Subir tudo:** `bun run dev` sobe o PostgreSQL no Docker Compose, espera ele responder, aplica as migrações pendentes
   e inicia a API e o site, que recarregam a cada mudança. `Ctrl+C` encerra a API e o site; o banco continua no Docker.
2. **Falha ao subir:** se o Docker estiver desligado ou uma migração falhar, o comando termina com código diferente de
   zero, mostra o erro e não inicia a API nem o site.
3. **Endereços:** site em `http://localhost:8080`, que repassa `/api` para a API na porta 3000; banco na porta 5432, aberta
   só para a própria máquina. A porta 8000 é do site da documentação.
4. **Variáveis de ambiente:** `apps/api/src/env.ts` valida todas ao iniciar e é o único arquivo que lê o ambiente. Se uma
   faltar ou for inválida, o processo termina com código 1 e a mensagem "Variável de ambiente ausente ou inválida:
   DATABASE_URL.", com o nome da variável e nunca o valor.
5. **`.env.example`** lista as variáveis, com os valores do banco local. O `.env` fica fora do git.
6. **Primeira migração:** nasce vazia, porque ainda não há tabela do produto. Ela cria o histórico do Prisma, de onde a
   página tira o dado.
7. **Página inicial:** mostra a última migração aplicada, lida do banco pela API.

### Verificações

8. **Quando rodam:** em todo PR e em todo push na `main`, no GitHub Actions.
9. **Seis tarefas em paralelo,** cada uma com limite de 10 minutos:

    | Tarefa | Falha quando |
    | --- | --- |
    | Lint | `bun lint --type-aware` aponta um problema |
    | Tipos | `bun check` aponta um erro |
    | Formatação | `bun fmt --check` encontra um arquivo fora do formato |
    | Testes unitários | `bun test` falha |
    | e2e | um teste no navegador, contra o build de produção, falha |
    | Migração | `prisma migration check` falha, o contrato mudou sem migração, ou as migrações não aplicam em um PostgreSQL 17 vazio |

10. **Cache:** o do Turborepo fica no cache do GitHub. Uma tarefa cujas entradas não mudaram reaproveita o resultado.
11. **Merge bloqueado:** a `main` só aceita PR com as seis tarefas aprovadas.
12. **Na máquina:** `bun run check` roda as mesmas seis.

### Design system

13. **Tema:** segue o do sistema até a pessoa trocar pelo botão. A escolha fica guardada no aparelho e vale na próxima
    abertura, sem piscar o tema anterior. O botão fica ao lado da logo no menu lateral e no topo da página no celular.
14. **Samurai:** no claro, é o de [`samurai-light.svg`](foundation/samurai-light.svg); no escuro, o de
    [`samurai-dark.svg`](foundation/samurai-dark.svg). Os olhos têm dois estados, fechados e abertos. Nesta
    entrega, ele só aparece na página de componentes.
15. **Troca para o escuro:** a armadura escurece, os olhos acendem e a sombra começa a subir da armadura. Cada fiapo nasce
    na borda dela, sobe e se apaga no próprio tempo, sem forma fixa atrás do corpo.
16. **Movimento reduzido:** com `prefers-reduced-motion: reduce`, as transições têm duração zero e a sombra fica parada.
17. **Menu:** lateral a partir de 761 px de largura, inferior até 760 px. O app só mostra telas que existem; nesta
    entrega, "Hoje".
18. **Página de componentes:** `/components.html` mostra cada componente, em todos os estados, e o menu completo. Existe
    no desenvolvimento e nos testes e2e, e fica fora do build de produção.

### Instalar e abrir offline

19. **Instalação:** o navegador oferece instalar o LARGO, que ganha o ícone do kabuto e abre em janela própria.
20. **Primeira visita com internet:** o service worker guarda os arquivos do app, inclusive fonte e ícones.
21. **Dado:** `GET /api/health` tenta a rede primeiro e guarda cada resposta 200. Se a rede falhar ou passar de 5
    segundos, vale a última resposta guardada, e a página diz que ela é antiga.
22. **API com erro:** uma resposta 503 ou 500 chega à página como erro. Ela não é trocada pelo dado guardado.
23. **Nunca guardados:** qualquer pedido que não seja `GET`, e qualquer rota de `/api` além de `/api/health`.
24. **Versão nova:** o app a procura ao abrir e ao voltar para a frente. A versão nova espera, e o app mostra um aviso com
    "Atualizar". A página só recarrega depois do toque; então o cache da versão antiga é apagado.
25. **Desenvolvimento:** o service worker não é registrado em `bun run dev`. `bun run preview` serve o build de produção em
    `http://localhost:8080` para testá-lo.

## Interface

As imagens são a referência visual das telas do M1. Parte do que mostram pertence a outros épicos.

![Hoje, no tema claro](foundation/today-light.png)

![Hoje, no tema escuro](foundation/today-dark.png)

![Contas a pagar, no tema escuro](foundation/bills-dark.png)

![Hoje, no celular](foundation/today-phone.png)

### Página inicial

| Estado | O que mostra |
| --- | --- |
| Carregando | "Carregando…" |
| Certo | "Banco na migração 20270104T1200_init, aplicada em 04/01/2027 às 12:00.", com os dados do banco e no horário de Brasília |
| Erro da API | "Não foi possível falar com o banco. Tente de novo em alguns instantes." e o botão "Tentar de novo" |
| Sem conexão, com dado guardado | A frase do estado certo e "Sem conexão. Este é o último dado visto." |
| Sem conexão, sem dado guardado | "Sem conexão. Abra o LARGO com internet uma vez para ver os dados." e o botão "Tentar de novo" |

O botão "Tentar de novo" chega com o design system, e os estados sem conexão, com o offline.

### Componentes

| Componente | Base | Estados e regras |
| --- | --- | --- |
| Botão | `<button>` | Principal e discreto. Normal, sobre, foco, pressionado e desabilitado; ao pressionar, o principal afunda 3 px |
| Botão de ícone | `<button>` | Os do botão discreto. Tem nome acessível |
| Marcador | `<input type="checkbox">` | Aberto e concluído, com foco. Desenho de 28 px e alvo de toque de 44 px |
| Campo de texto | `<label>` e `<input>` | Normal, foco, desabilitado e inválido. O erro aparece embaixo e é ligado por `aria-describedby` |
| Seletor | `<label>` e `<select>` | Os mesmos do campo de texto |
| Painel | `<section>` | Título e, à direita, total ou ação |
| Linha de lista | `<li>` | Título e origem à esquerda, valor e prazo à direita; colunas alinhadas entre os grupos com `subgrid` |
| Ícone de categoria | `<svg>` | As nove cores da tabela de categorias; o nome sempre acompanha em texto |
| Barra de progresso | `<progress>` | Normal e acima do limite; o valor sempre acompanha em texto |
| Aviso | Custom Element com `popover` | No topo. Some após 6 segundos, exceto com o ponteiro ou o foco nele. Um aviso novo substitui o anterior |
| Diálogo | `<dialog>` | Fecha com `Esc`, no fundo e em "Cancelar"; o foco volta para o que o abriu |
| Estado da tela | HTML e CSS | Carregando, vazio, erro e sem conexão, com ação opcional |

O aviso de versão nova é a exceção ao tempo: diz "Há uma versão nova do LARGO.", tem as ações "Atualizar" e "Fechar" e
fica até uma delas. Fechado, volta na próxima abertura.

Completam o conjunto o menu, o botão de tema, a logo ([clara](foundation/logo-light.svg) e
[escura](foundation/logo-dark.svg)), o samurai e os [ícones](foundation/icons.svg), em um arquivo só.

O menu completo, na página de componentes, tem Hoje e Jornada; em Dinheiro, Mês, Lançamentos, Contas a pagar e Próximos
meses; em Tempo, Tasks e Agenda. No celular, tem Hoje, Dinheiro, Largar, Tasks e Jornada.

### Cores

| Papel | Claro | Escuro |
| --- | --- | --- |
| `--color-page` | `#f3f3f5` | `#2a2f3a` |
| `--color-surface` | `#ffffff` | `#353b48` |
| `--color-surface-soft` | `#f6f6f7` | `#3f4654` |
| `--color-line` | `#e7e8ea` | `#444b5a` |
| `--color-control` | `#858992` | `#99a1b1` |
| `--color-text` | `#1c1c1e` | `#eceef3` |
| `--color-text-muted` | `#62656c` | `#b9c0ce` |
| `--color-action` | `#ff7a14` | `#ff8a35` |
| `--color-action-edge` | `#d95c00` | `#cf6512` |
| `--color-on-action` | `#2a1303` | `#2a1303` |
| `--color-selected` | `#fff0e4` | `#464e5e` |
| `--color-link` | `#a83e00` | `#ffb680` |
| `--color-danger` | `#c5281c` | `#ffaaa0` |
| `--color-success` | `#1b7a43` | `#8adfae` |
| `--color-checked` | `#1b8a4b` | `#1b8a4b` |
| `--color-on-checked` | `#ffffff` | `#ffffff` |
| `--color-backdrop` | preto a 40% | preto a 40% |
| `--color-focus` | `#1f6f96` | `#9dd3f2` |
| `--color-scene` | `#ddf1fa` | `#40516f` |
| `--color-track` | `#ecedf0` | `#4a5262` |

Cada categoria tem uma cor de ícone e uma de fundo:

| Categoria | Claro | Escuro |
| --- | --- | --- |
| Moradia | `#2563c9` em `#e4edfc` | `#a5c5ff` em `#485267` |
| Mercado | `#1b7a43` em `#dff5e7` | `#8adfae` em `#435759` |
| Educação | `#8a5430` em `#f5e8dd` | `#e6bf9f` em `#535157` |
| Transporte | `#8a5a00` em `#fff0c4` | `#f5d36e` em `#56554e` |
| Lazer | `#c02e69` em `#fde5ee` | `#ffa9ca` em `#574e5e` |
| Saúde | `#0b7671` em `#d8f3f1` | `#86dfd9` em `#435761` |
| Outros | `#5c6066` em `#ecedf0` | `#c3c8d2` em `#4d535f` |
| Ganho e task | `#b34200` em `#ffe8d4` | `#ffb680` em `#575052` |
| Evento | `#1f6f96` em `#ddf1fa` | `#9dd3f2` em `#475565` |

Texto tem contraste mínimo de 4,5:1 com o fundo; ícone e borda de controle, de 3:1. Os desenhos do samurai e da logo têm
cores próprias, dentro do SVG.

### Medidas

| Grupo | Valores |
| --- | --- |
| Texto | 14, 16 e 18 px; título de 24 a 28 px; número de destaque de 40 a 48 px |
| Espaço | 4, 8, 12, 16, 24 e 32 px |
| Cantos | 14 px em controles e 24 px em painéis |
| Controles | 44 px de altura mínima |
| Movimento | 180 ms |

A Gabarito é servida pelo próprio app, com `font-display: swap`. A Dela Gothic One só aparece na logo, já convertida em
traçado, e não é carregada.

<a id="padrao-do-front"></a>

### Padrão do front

1. O elemento nativo vem antes do JavaScript: `<dialog>` com `command` e `commandfor`, `popover`, `<input>` e `<select>`.
2. O CSS usa `@layer` para a ordem das regras e `@scope` para isolar cada Custom Element. `!important` é proibido.
3. Cada papel de cor é declarado uma vez, com `light-dark()`. Fora de `tokens.css`, nenhum CSS tem cor escrita direto nem
   lê primitivo.
4. O componente se adapta ao próprio espaço, com `@container`, e as colunas se alinham com `subgrid`.
5. O que o CSS resolve, como esconder um grupo vazio com `:has()`, não vai para o TypeScript.
6. Texto que vem de fora entra por `textContent`. `innerHTML` só recebe HTML do próprio projeto.
7. Um item de lista mantém o mesmo elemento ao mudar de lugar, para o foco e a animação o acompanharem.

Um teste unitário lê os arquivos CSS e falha quando a regra 2, quanto ao `!important`, ou a regra 3 é quebrada.

## Contrato

### `GET /api/health`

- **Autenticação:** nenhuma.
- **Entrada:** nenhuma.
- **Saída:** 200 com a última migração do app registrada em `prisma.ledger`, e `Cache-Control: no-store`.

  ```json
  { "migration": "20270104T1200_init", "appliedAt": "2027-01-04T15:00:00.000Z" }
  ```

- **Conexões:** a API abre no máximo 5 conexões com o banco.

### Erros da API

| Status | Corpo | Quando |
| --- | --- | --- |
| 404 | `{ "error": "not_found" }` | A rota não existe |
| 500 | `{ "error": "internal_error" }` | Erro inesperado; o detalhe vai só para o log |
| 503 | `{ "error": "database_unavailable" }` | O banco não responde em 3 segundos |

### Arquivos do app

| Arquivo | Regra |
| --- | --- |
| `manifest.webmanifest` | `name` e `short_name` "LARGO", `lang` `pt-BR`, `id`, `start_url` e `scope` `/`, `display` `standalone`, `theme_color` e `background_color` `#f3f3f5` |
| Ícones | Kabuto sobre `#ddf1fa`: 192 e 512 px, 512 px `maskable` com o símbolo nos 80% centrais, e `apple-touch-icon` opaco de 180 px |
| `sw.js` | Servido com `Cache-Control: no-cache`; a lista de arquivos e a versão são gravadas nele pelo build |

## Impacto no sistema

Esta spec entrou no repositório junto com a correção dos documentos que descreviam a stack anterior: `AGENTS.md`,
arquitetura, modelo de dados, visão geral dos requisitos e extensões recomendadas do editor.

As próprias entregas atualizam:

- **`AGENTS.md`:** os comandos das verificações, na segunda.
- **`docs/product/design/`:** o livro da marca e a página de tokens, que explica os papéis e aponta para o `tokens.css`,
  na terceira.
- **`docs/README.md`:** a pasta de design, na terceira.

O Sprint 1 estima a Fundação em 8 pontos, sem design system nem offline, e precisa de nova estimativa.

## Fora do escopo

- **Publicação:** épico próprio, ainda sem issue. Já está decidido: API em contêiner e front estático na Vercel; banco no
  Supabase; GitHub Actions aplica a migração e depois publica, a cada merge na `main`, uma publicação por vez.
- **Teste no iPhone e no Android:** precisa do site em HTTPS, e fica para a publicação.
- **Botão e guia de instalação dentro do app:** [#4](https://github.com/TheoOdawara/largo/issues/4).
- **Ligação entre formulário e esquema do Zod:** entra com o primeiro formulário, na
  [#4](https://github.com/TheoOdawara/largo/issues/4).
- **Escrita offline,** com banco no aparelho, fila de envio e regra de conflito:
  [#5](https://github.com/TheoOdawara/largo/issues/5). O uso offline ainda precisa entrar nos requisitos.
- **`packages/domain`:** nasce com as primeiras regras de dinheiro, na [#5](https://github.com/TheoOdawara/largo/issues/5).
- **Jogo:** pontos, níveis, missões, Jornada, evolução do samurai e a [lua sangrenta](foundation/samurai-blood-moon.svg),
  que aparece só em momentos raros. Precisa entrar nos requisitos e ganhar um épico.
- **Firefox:** o padrão de código foi conferido nos motores do Safari e do Chrome.

## Critérios de aceite

### 1. O projeto sobe com um comando

```gherkin
Dado um clone novo, com Docker ligado, dependências instaladas e o .env criado a partir do .env.example
Quando a pessoa roda bun run dev
Então http://localhost:8080 mostra o nome e a data da última migração
E a data está no horário de Brasília
```

### 2. O banco está fora do ar

```gherkin
Dado o site aberto e o banco parado
Quando a página pede GET /api/health
Então a API responde 503 com database_unavailable em até 3 segundos
E a página mostra "Não foi possível falar com o banco. Tente de novo em alguns instantes."
```

### 3. Falta uma variável de ambiente

```gherkin
Dado um ambiente sem DATABASE_URL
Quando a API inicia
Então o processo termina com código 1
E a mensagem traz o nome da variável, sem nenhum valor
```

### 4. A rota não existe ou o servidor falha

```gherkin
Dado a API no ar
Quando chega um pedido a uma rota inexistente
Então a resposta é 404 com not_found
Quando uma rota lança um erro inesperado
Então a resposta é 500 com internal_error, sem o detalhe do erro
```

### 5. Um PR com erro não entra

```gherkin
Dado um PR em que uma das seis tarefas falha
Quando alguém tenta fazer o merge na main
Então o GitHub bloqueia o merge
```

### 6. O contrato mudou sem migração

```gherkin
Dado um PR que altera prisma/contract.prisma sem criar a migração
Quando as verificações rodam
Então a tarefa de migração falha
```

### 7. O que não mudou não roda de novo

```gherkin
Dado um PR com as verificações aprovadas
Quando entra um commit que só altera a documentação
Então as seis tarefas reaproveitam o resultado do cache
```

### 8. Os componentes são acessíveis nos dois temas

```gherkin
Dado a página de componentes, no tema claro e no escuro
Quando a verificação automática roda
Então não há violação das WCAG 2.2 de nível A ou AA
E todo controle é alcançado e usado só com o teclado
```

### 9. As telas cabem em qualquer largura

```gherkin
Dado a página inicial e a de componentes
Quando a largura é de 360, 820, 1440 ou 1920 px
Então não há rolagem horizontal da página
E o menu é inferior em 360 px e lateral nas demais
```

### 10. A troca de tema

```gherkin
Dado a página de componentes, em um aparelho com o sistema no tema claro
Quando a pessoa toca no botão de tema
Então a interface fica escura e o samurai vira o das sombras
E, ao reabrir, o tema continua escuro
```

### 11. Uma cor fora dos tokens

```gherkin
Dado um CSS de componente com uma cor escrita direto, um primitivo ou !important
Quando os testes unitários rodam
Então eles falham e dizem o arquivo e a linha
```

### 12. O aviso com desfazer

```gherkin
Dado um aviso aberto na página de componentes
Quando passam 6 segundos sem ponteiro nem foco nele
Então ele some
Quando o foco está nele
Então ele permanece
```

### 13. O app abre sem internet

```gherkin
Dado o build de produção já aberto uma vez com internet
Quando o servidor para e a pessoa reabre o app
Então a página abre com estilo, fonte e ícones
E mostra o último dado e "Sem conexão. Este é o último dado visto."
```

### 14. O dado antigo não esconde um erro

```gherkin
Dado um dado guardado e o banco fora do ar, com a API respondendo
Quando a página pede GET /api/health
Então ela mostra o erro, e não o dado guardado
```

### 15. Chega uma versão nova

```gherkin
Dado o app aberto na versão 1
Quando a versão 2 fica disponível
Então a página continua na versão 1 e mostra "Há uma versão nova do LARGO."
Quando a pessoa toca em "Atualizar"
Então a página recarrega na versão 2
E o cache da versão 1 não existe mais
```

### 16. O app pode ser instalado

```gherkin
Dado o build de produção em http://localhost:8080
Quando a pessoa o instala pelo Chrome no computador
Então ele ganha o ícone do kabuto e abre em janela própria
```

## Plano de execução

| Etapa | Issue | Título | Escopo | Pronto quando | Depois de |
| --- | --- | --- | --- | --- | --- |
| 1 | [#13](https://github.com/TheoOdawara/largo/issues/13) | Subir o projeto na máquina | Raiz do monorepo, Docker Compose, `apps/api` (ambiente, contrato, primeira migração, `/api/health`, erros), `apps/web` (página inicial sem estilo) e testes unitários | Cenários 1 a 4; `bun run dev` mostra a migração em `localhost:8080` | — |
| 2 | [#14](https://github.com/TheoOdawara/largo/issues/14) | Verificar cada PR no CI | `.github/workflows/`, `e2e/`, cache do Turborepo, `bun run check`, regra de merge da `main` e comandos no `AGENTS.md` | Cenários 5 a 7, com um PR de erro proposital bloqueado; os cenários 1 e 2 passam a rodar como e2e | 1 |
| 3 | [#15](https://github.com/TheoOdawara/largo/issues/15) | Criar o design system | `apps/web/src/styles/`, componentes, menu, tema, logo, samurai, ícones, fonte, `/components.html`, testes de acessibilidade e de CSS, `docs/product/design/`; remove `docs/specs/foundation/sample/`, que os componentes substituem (1 referência: a decisão 10) | Cenários 8 a 12 | 2 |
| 4 | [#16](https://github.com/TheoOdawara/largo/issues/16) | Instalar e abrir offline | Manifesto, ícones do app, service worker, aviso de versão, estados sem conexão, `bun run preview` e testes e2e | Cenários 13 a 16 | 3 |
