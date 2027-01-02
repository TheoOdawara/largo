# Entrar no LARGO

> **Status:** publicada
> **Issue:** [#19](https://github.com/TheoOdawara/largo/issues/19)
> **Requisitos:** FR-ACC-01, NFR-SEC-05, NFR-INTR-01, NFR-INTR-02, NFR-INTR-03

O LARGO vai ao ar em `largo-app.vercel.app`, e só o dono entra, com senha e o código do aplicativo autenticador. Este é
o primeiro código do repositório: traz também as verificações, o banco, a publicação, o design system e um app
instalável que abre sem internet.

## Decisões

1. **Tamanho do épico:** a base completa entra aqui, inclusive o banco ligado e todos os componentes do design system.
2. **Conta e autenticador na tela:** o dono cria a conta, cadastra o autenticador e troca os dois pelo site. Usar o
   LARGO nunca exige terminal.
3. **Código de instalação:** o primeiro acesso pede um código que quem instala define na Vercel. Sem ele, um estranho
   que abrisse o endereço antes do dono ficaria com a instância.
4. **Quem não consegue mais entrar:** quem instalou apaga o usuário no painel do Supabase, e o dono refaz o primeiro
   acesso. Os dados da instância não são ligados ao usuário do login e permanecem.
5. **Sessão:** termina depois de 30 dias sem uso. O prazo automático do Supabase é pago, então o LARGO o controla.
6. **Telas depois de entrar:** "Hoje", ainda vazia, e "Ajustes". O nome "Conta" não serve porque já é a conta bancária
   no glossário.
7. **Visual da entrada:** cena do samurai e formulário lado a lado no computador, e um sobre o outro no celular.
8. **Offline:** o LARGO precisa funcionar sem internet, com consulta, lançamento e mensagem para a IA. Este épico
   entrega a abertura offline. A fila de envio nasce com o primeiro lançamento, no #20.
9. **Endereço:** o grátis da Vercel. O app instalado pertence ao endereço, e trocá-lo obriga a reinstalar.
10. **Publicar só no merge:** o épico é um PR só, e o site vai ao ar quando ele entra na `main`. Até lá, o app roda na
    máquina de quem desenvolve contra o banco de produção, ainda vazio, para os problemas do pooler aparecerem cedo. O
    que depende do site no ar é conferido depois do merge, e cada correção vai em um PR próprio.
11. **TypeScript 6.0:** o `typescript-eslint` ainda não aceita a versão 7.
12. **30 dias no servidor:** além do cookie, o servidor lê a data da última renovação em `auth.sessions` e encerra a
    sessão vencida. Só com o cookie, uma cópia dele continuaria entrando depois do prazo.
13. **Quem diz se há dono:** uma consulta a `auth.mfa_factors`. Uma tabela própria ficaria errada quando alguém apagasse o
    usuário no painel, que é a recuperação da decisão 4.
14. **Biblioteca do login:** `@supabase/ssr`, a que o Supabase indica para o SvelteKit.
15. **QR code desenhado no servidor:** a imagem do Supabase tem 406 KB e obrigaria a afrouxar a política de conteúdo. O
    desenho próprio tem 12 KB.
16. **Testes do login:** usam um segundo Supabase local, para não apagar a conta de quem desenvolve.
17. **Nome do autenticador novo:** na troca, leva a data depois do e-mail, como `LARGO: dono@exemplo.com (01/01/2027)`.
    Com o mesmo nome, o Microsoft Authenticator oferece gravar o novo por cima do antigo, e quem desistisse da troca
    depois disso ficaria sem entrar. O primeiro acesso não leva data.
18. **Service worker:** `@vite-pwa/sveltekit`, com o Workbox. Ele guarda os arquivos do app e as telas, e o que é só do
    LARGO, como apagar as cópias, fica em `src/lib/offline/service-worker.ts`.
19. **Internet lenta:** depois de 8 segundos sem resposta, o app abre a cópia. O servidor espera até 5 segundos pelo
    Supabase, e um prazo menor abriria a cópia antes da resposta dele.
20. **Aviso de instalar:** aparece em "Hoje", depois de entrar, uma vez por aparelho.

## Comportamento e regras

### Projeto e verificações

1. **Variáveis de ambiente:** `src/env.ts` valida todas com o Zod. Se uma faltar ou for inválida, o app não inicia, e o
   erro traz o nome da variável, nunca o valor.
2. **Verificações:** rodam em paralelo em todo PR e em todo push na `main`. `pnpm check` roda as mesmas na máquina.

    | Verificação | Falha quando |
    | --- | --- |
    | Lint | O ESLint aponta um problema |
    | CSS | O Stylelint encontra `!important`, um recurso que falta em algum navegador atual fora de `@supports` ou, fora dos tokens, cor escrita direto ou primitivo |
    | Formatação | O Prettier encontra um arquivo de código fora do formato |
    | Markdown | O markdownlint aponta um problema |
    | Tipos | O `svelte-check` aponta um erro |
    | Unitários | Um teste sem banco falha |
    | Banco | Uma migração não aplica em um banco vazio, o esquema mudou sem migração, ou um teste no Supabase local falha |
    | Navegador | Um teste do Playwright, contra o build de produção, falha |

3. **Navegadores dos testes:** Chromium e WebKit, em 360 px de largura. O teste offline automático roda só no Chromium,
   e o celular do dono é conferido à mão.

### Publicação

4. **Ordem:** a cada merge na `main`, o GitHub Actions repete as verificações, aplica as migrações, publica na Vercel e
   chama `GET /api/health`. Uma publicação roda por vez, e uma etapa que falha impede as seguintes.
5. **Conferência com falha:** se `/api/health` não responder 200, a execução fica vermelha. A versão nova continua no ar
   até alguém corrigir ou voltar a anterior pelo painel da Vercel.
6. **Cifra:** um acesso por HTTP é redirecionado para HTTPS antes de qualquer dado. A conexão com o banco usa TLS,
   sem conferir o certificado, e o Supabase recusa a que vier sem cifra.
7. **Cabeçalhos:** toda página só carrega script, estilo, imagem, fonte e dados do próprio app, só envia formulário para
   ele e não abre dentro de outro site. As telas de quem entrou saem com `Cache-Control: private, no-store`.

### Design system

8. **Componentes:** todos os de [componentes](../product/design/components.md), com os estados e as regras de lá.
9. **Página de componentes:** `/components` mostra cada um, em todos os estados, e o menu completo. Existe no
   desenvolvimento e nos testes, e em produção responde 404. Nos testes, quem a liga é a variável `COMPONENTS_PAGE`.
10. **Tema:** segue o do sistema até a pessoa trocá-lo no botão. A escolha fica no aparelho e vale na próxima abertura,
    sem piscar o tema anterior. Escolher o tema que o sistema já usa apaga a escolha.
11. **Menu:** mostra só "Hoje" e "Ajustes", as telas que existem.

### Quem entra

12. **Sessão completa:** só vale a sessão com senha e código conferidos. O servidor a confere no Supabase a cada pedido.
13. **Sem sessão completa:** qualquer tela leva à entrada, e qualquer outro pedido recebe 401. Ficam liberados só a
    entrada, o primeiro acesso, `/offline`, `/api/health` e os arquivos fixos do app. Um endereço novo nasce bloqueado.
14. **Supabase Auth fora do ar:** a tela mostra "Não foi possível conferir seu acesso. Tente de novo em alguns
    instantes." e o botão "Tentar de novo". A sessão é mantida. O servidor espera até 5 segundos, mostra a falha em
    `/login` e, na volta do serviço, abre "Hoje".

### Primeiro acesso

15. **Quando existe:** enquanto a instância não tem um usuário com autenticador confirmado, a entrada leva ao primeiro
    acesso. Depois disso, o primeiro acesso leva à entrada.
16. **Conta:** o dono informa o código de instalação, o e-mail e a senha. O código também pode vir no link, depois de
    `#`, a parte do endereço que o navegador não envia ao servidor.
17. **Autenticador:** a tela mostra o QR code e o botão "Copiar a chave", para quem está no mesmo celular. A conta fica
    pronta quando o dono digita um código válido, e ele cai em "Hoje".
18. **Primeiro acesso incompleto:** a senha sozinha não continua o cadastro. O dono recomeça com o código de instalação,
    e a conta incompleta é substituída. Recarregar a página do QR code também recomeça.

### Entrada

19. **Dois passos:** o código só é pedido depois da senha certa. Com o código certo, o dono cai em "Hoje".
20. **Tentativas:** valem os limites do Supabase, contados pelo endereço IP de quem tenta: 150 pedidos de senha ou de
    renovação da sessão a cada 5 minutos, e 15 pedidos do autenticador por minuto. O servidor repassa esse IP ao
    Supabase.
21. **Prazo:** a sessão termina após 30 dias sem uso, e cada uso com internet renova o prazo.

### Ajustes

22. **Trocar a senha:** pede a atual e a nova, que precisa ser diferente, e encerra a sessão dos outros aparelhos.
23. **Trocar o autenticador:** pede a senha e mostra um QR code novo. O antigo só sai depois que o novo gera um código
    válido, e a troca encerra a sessão dos outros aparelhos. Se o Supabase cair depois de aceitar o código, "Concluir"
    de novo termina a troca, e a entrada já pede o código do novo.
24. **Sair:** encerra a sessão deste aparelho e apaga o que o LARGO guardou nele para abrir offline.
25. **Sair de todos:** depois de uma confirmação, encerra todas as sessões, inclusive a deste aparelho. Cada um dos
    outros volta à entrada, e apaga o que guardou, no próximo acesso com internet.
26. **Fechar um diálogo:** apaga o que foi digitado, e a troca do autenticador recomeça pela senha. Com o QR code na
    tela, um toque no fundo não fecha o diálogo.

### Instalar e abrir offline

27. **Instalação:** no Android e no iOS, o LARGO vai para a tela inicial com o ícone do kabuto e abre em janela própria.
    "Hoje" avisa uma vez por aparelho: "Instale o LARGO para abrir sem o navegador.". "Instalar" abre a janela do
    navegador. No iPhone e no iPad, que não têm essa janela, "Ver como" mostra os passos. O aviso não aparece com o app
    instalado nem sem internet, e o de versão nova vem antes dele.
28. **Abrir sem internet:** com a sessão aberta, "Hoje" e "Ajustes" abrem como na última visita, com "Sem conexão."
    embaixo do título. As duas são guardadas assim que o dono entra. A data de "Hoje" vem do aparelho, e os botões de
    "Ajustes" ficam desabilitados. Com a cópia aberta, o app tenta de novo a cada 30 segundos e se atualiza sozinho
    quando a internet volta. Um envio sem internet mostra "Sem conexão. Tente de novo quando a internet voltar." e
    mantém o que foi digitado.
29. **Prazo offline:** passados 30 dias sem contato com o servidor, ou sem sessão aberta, o app mostra só "Sem conexão.
    Conecte-se à internet para entrar." e o botão "Tentar de novo".
30. **O que fica no aparelho:** os arquivos do app e as telas de quem entrou. Senha, código e chave do autenticador
    nunca ficam. As telas são apagadas quando a entrada aparece por falta de sessão, e ficam quando ela aparece porque
    o Supabase está fora do ar.
31. **Versão nova:** o app mostra "Há uma versão nova do LARGO.", com "Atualizar" e "Fechar". A página só recarrega
    depois do toque em "Atualizar". O app procura uma versão ao abrir, ao voltar para a frente e a cada hora.

### Interface

![Entrada, no celular e no computador](sign-in/sign-in.webp)

![Primeiro acesso, nos dois passos e nos dois temas, e o código da entrada](sign-in/first-access.webp)

![Hoje, antes do primeiro lançamento](sign-in/today.webp)

![Ajustes](sign-in/settings.webp)

| Campo | Tipo | Regra | Mensagem de erro |
| --- | --- | --- | --- |
| Código de instalação | texto | Igual a `SETUP_CODE` | "Código de instalação incorreto." |
| E-mail | `email` | E-mail válido | "Digite um e-mail válido." |
| Senha, na entrada | `password` | Obrigatória | "Digite a senha." |
| Senha nova | `password` | De 12 a 72 caracteres, sem exigir símbolo ou número | "A senha precisa ter de 12 a 72 caracteres." |
| Senha nova, na troca | `password` | A mesma, e diferente da atual | A mesma, ou "A senha nova precisa ser diferente da atual." |
| Código | 6 números | Aceita colar e o preenchimento automático | "Código incorreto ou vencido. Digite o que aparece agora." |

Todos são obrigatórios. O e-mail e a senha aceitam o gerenciador de senhas do aparelho.

| Ação | Efeito | Mensagens |
| --- | --- | --- |
| "Continuar", na entrada | Confere e-mail e senha e pede o código | Erro: "E-mail ou senha incorretos." |
| "Entrar" | Confere o código e abre "Hoje" | A do campo |
| "Voltar" | Descarta a senha conferida e volta ao primeiro passo | |
| "Continuar", no primeiro acesso | Cria a conta e mostra o QR code | As dos campos |
| "Copiar a chave" | Copia a chave do autenticador | Certo: "Chave copiada.", ao lado do botão |
| "Concluir" | Confirma o autenticador | A do campo |
| "Trocar", na senha | Abre um diálogo com a senha atual, a nova e o botão "Trocar" | Certo: "Senha trocada." · Erro: "Senha atual incorreta." |
| "Trocar", no autenticador | Abre um diálogo com a senha e "Continuar" e, depois, o QR code e "Concluir" | Certo: "Autenticador trocado." · Erro: "Senha incorreta." |
| "Sair" | Encerra a sessão e volta à entrada | |
| "Sair de todos" | Pede confirmação: "Sair de todos os aparelhos? Você vai precisar entrar de novo em cada um." | |

Quando um limite de tentativas estoura, qualquer uma delas mostra "Muitas tentativas. Espere alguns minutos e tente de
novo."

### Contrato

| Endereço | Quem acessa | O que faz |
| --- | --- | --- |
| `/` | Sessão completa | "Hoje" |
| `/settings` | Sessão completa | "Ajustes" |
| `/login` | Livre | Entrada, nos dois passos |
| `/setup` | Livre enquanto não há dono | Primeiro acesso |
| `/offline` | Livre | "Sem conexão.", que o aparelho guarda e abre no lugar de uma tela sem cópia |
| `/components` | Desenvolvimento e testes | Página de componentes |
| `GET /api/health` | Livre | Faz duas consultas em paralelo no banco |

- **`/api/health`:** responde 200 com `{ "status": "ok" }`, ou 503 com o código `database_unavailable` se o banco
  não responder em 3 segundos. As duas consultas em paralelo existem porque um driver pode travar só no pooler.
- **Sem sessão completa:** 401 com o código `unauthorized` em `/api/` e 303 para `/login` no resto.
- **Erros:** em `/api/`, todo erro sai como `application/problem+json`, da
  [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457), com `type`, `title`, `status`, `detail`, `instance` e `code`.
- **Cookies da sessão:** `HttpOnly`, `Secure`, `SameSite=Lax` e validade de 30 dias.

| Variável | Onde fica | Regra |
| --- | --- | --- |
| `SUPABASE_URL` | Vercel | Endereço do projeto |
| `SUPABASE_SECRET_KEY` | Vercel | Chave secreta, exigida para repassar o IP ao Supabase |
| `DATABASE_URL` | Vercel | Pooler em modo transação, com `?sslmode=no-verify` |
| `SETUP_CODE` | Vercel | No mínimo 32 caracteres |
| `COMPONENTS_PAGE` | Testes | Opcional. Com `true`, `/components` abre no build de produção |
| `MIGRATION_DATABASE_URL` | GitHub | Pooler em modo sessão, com `?sslmode=no-verify`: a conexão direta usa IPv6, que o GitHub Actions não tem |
| `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | GitHub | Publicação |

No Supabase, o cadastro fica desligado, a senha mínima é de 12 caracteres, a troca de senha exige a atual, o repasse de
IP fica ligado e a API pública das tabelas, desligada.

### Impacto no sistema

- **`AGENTS.md`:** o código começou; entram os comandos e o TypeScript 6.0.
- **[Supabase](../system/architecture/building-blocks/supabase.md#login):** a conta nasce no primeiro acesso, e não na
  instalação, e a recuperação é apagar o usuário no painel.
- **[Interface](../system/architecture/building-blocks/interface.md):** abertura offline e o que fica no aparelho.
- **[Segurança](../system/architecture/concepts/security.md):** código de instalação, prazo da sessão e repasse do IP.
- **[Implantação](../system/architecture/deployment.md):** conferência depois de publicar.
- **[Riscos](../system/architecture/risks.md):** o Safari não envia nada em segundo plano, então no iPhone a fila
  offline do
  #20 só anda com o app aberto.
- **[Componentes](../product/design/components.md#menu):** "Ajustes" no menu.
- **Requisitos:** faltam dois, a entrar pelo `/tightship:requirements` antes do #20: usar o LARGO sem internet, com
  consulta e lançamento, e escrever para a IA dentro do app. Hoje a conversa só existe no Telegram.

## Fora do escopo

- **Banco no aparelho, lançamento offline, fila de envio e conflito entre aparelhos:** #20, onde nasce o primeiro dado.
- **Mensagem para a IA dentro do app, inclusive na fila offline:** #22.
- **Códigos de recuperação:** o Supabase já os tem na biblioteca, mas ainda não os liberou para os projetos.
- **Trocar o e-mail:** o envio padrão do Supabase só entrega à equipe do projeto. Refazer o primeiro acesso resolve.
- **Guia de instalação da instância:** #28.
- **Lugar de "Ajustes" no celular com o menu completo:** o épico que acrescentar o quinto item o define.
- **Jogo:** pontos, níveis, missões e Jornada ainda não estão nos requisitos.

## Critérios de aceite

### 1. Falta uma variável de ambiente

```gherkin
Dado um ambiente sem DATABASE_URL
Quando o app inicia
Então ele não sobe
E o erro traz o nome da variável, sem nenhum valor
```

### 2. O banco responde ou está fora do ar

```gherkin
Dado o app no ar
Quando chega GET /api/health
Então a resposta é 200 com o status ok
E, com o banco parado, é 503 com database_unavailable em até 3 segundos
```

### 3. A migração falha na publicação

```gherkin
Dado um merge na main com uma migração que não aplica
Quando a publicação roda
Então ela para antes da Vercel
E a versão anterior continua no ar
```

### 4. O acesso sem cifra

```gherkin
Dado o site publicado
Quando alguém o abre por http://
Então é redirecionado para https:// sem receber nenhum dado
E uma conexão com TLS mais antigo que o 1.2 é recusada
```

### 5. As telas são acessíveis e cabem em toda largura

```gherkin
Dada cada tela e a página de componentes, nos dois temas
Quando são conferidas em 360, 820, 1440 e 1920 px
Então a verificação automática aponta 0 violação A ou AA
E não há rolagem horizontal da página
E toda função pode ser usada só com o teclado
E todos os textos estão em português do Brasil
```

### 6. O tema escolhido permanece

```gherkin
Dado o sistema no tema claro
Quando o dono escolhe o escuro e reabre o app
Então o app abre no escuro, sem mostrar o claro antes
```

### 7. Alguém sem sessão abre um endereço

```gherkin
Dada uma instância com dono e uma pessoa sem sessão
Quando ela abre / ou /settings
Então vê só a tela de entrada
E um pedido que não é de tela recebe 401
```

### 8. O dono faz o primeiro acesso

```gherkin
Dada uma instância sem dono
Quando a pessoa informa o código de instalação, o e-mail, a senha e um código válido do autenticador
Então cai em "Hoje"
E /setup passa a levar à entrada
```

### 9. O código de instalação está errado

```gherkin
Dada uma instância sem dono
Quando a pessoa informa outro código de instalação
Então vê "Código de instalação incorreto."
E nenhuma conta é criada
```

### 10. O primeiro acesso ficou pela metade

```gherkin
Dada uma conta criada sem autenticador confirmado
Quando alguém entra com a senha certa dela
Então volta ao início do primeiro acesso, que pede o código de instalação
E não vê QR code nem dado nenhum
```

### 11. O dono entra

```gherkin
Dado o dono sem sessão
Quando informa a senha certa e o código atual
Então cai em "Hoje"
E a sessão vale por 30 dias sem uso
```

### 12. Senha ou código errado

```gherkin
Dado o dono na entrada
Quando erra a senha
Então vê "E-mail ou senha incorretos." e o código não é pedido
E, com a senha certa e o código errado, vê "Código incorreto ou vencido. Digite o que aparece agora." e continua fora
```

### 13. Um estranho esgota as tentativas dele

```gherkin
Dado um endereço IP que passou do limite de tentativas
Quando ele tenta de novo
Então vê "Muitas tentativas. Espere alguns minutos e tente de novo."
E o dono, em outro endereço IP, entra normalmente
```

### 14. O Supabase Auth está fora do ar

```gherkin
Dado o dono com a sessão aberta
Quando abre o app e o Supabase Auth não responde
Então vê "Não foi possível conferir seu acesso. Tente de novo em alguns instantes."
E, na volta do serviço, continua com a sessão aberta
```

### 15. O dono sai

```gherkin
Dado o dono com a sessão aberta
Quando toca em "Sair"
Então volta à entrada e precisa de senha e código de novo
E o que estava guardado para abrir offline não existe mais no aparelho
```

### 16. O dono troca a senha

```gherkin
Dado o dono com a sessão aberta em dois aparelhos
Quando troca a senha em um deles
Então vê "Senha trocada." e continua nele
E o outro volta à entrada no próximo acesso
E, com a senha atual errada, vê "Senha atual incorreta." e nada muda
```

### 17. O dono troca o autenticador

```gherkin
Dado o dono em "Ajustes"
Quando informa a senha, lê o QR code novo e digita um código válido dele
Então vê "Autenticador trocado." e o antigo deixa de funcionar
E, se desistir antes do código, o antigo continua funcionando
```

### 18. O dono sai de todos os aparelhos

```gherkin
Dado o dono com a sessão aberta em dois aparelhos
Quando confirma "Sair de todos" em um deles
Então os dois precisam entrar de novo
E o outro apaga o que guardou assim que acessa com internet
```

### 19. O dono instala o app

```gherkin
Dado o site aberto no Android e no iPhone
Quando o dono o põe na tela inicial
Então ele aparece com o ícone do kabuto e abre em janela própria
```

### 20. O dono abre sem internet

```gherkin
Dado o dono com a sessão aberta e o aparelho em modo avião
Quando abre o app instalado
Então vê "Hoje" com a data do aparelho e "Sem conexão." embaixo do título
E os botões de "Ajustes" estão desabilitados
E, depois de 30 dias sem contato com o servidor, vê só "Sem conexão. Conecte-se à internet para entrar."
```

### 21. Há uma versão nova

```gherkin
Dado o app aberto em uma versão anterior
Quando uma nova é publicada
Então aparece "Há uma versão nova do LARGO."
E a página só recarrega depois do toque em "Atualizar"
```

## Plano de execução

| Etapa | Issue | Título | Escopo | Pronta quando | Depois de |
| --- | --- | --- | --- | --- | --- |
| 1 | [#30](https://github.com/TheoOdawara/largo/issues/30) | Criar o projeto e as verificações | SvelteKit com uma página simples, `src/env.ts`, ESLint, Stylelint, Prettier, markdownlint, `svelte-check`, Vitest, Playwright, `pnpm check` e CI | `pnpm check` e o CI passam; cenário 1 | — |
| 2 | [#31](https://github.com/TheoOdawara/largo/issues/31) | Ligar o banco | Supabase local no Docker, Drizzle, primeira migração vazia, `/api/health` e a verificação de banco no CI | A migração aplica em um banco vazio; cenário 2 | 1 |
| 3 | [#32](https://github.com/TheoOdawara/largo/issues/32) | Publicar a cada merge | Projetos na Vercel e no Supabase, variáveis, configuração do login, GitHub Actions, TLS e cabeçalhos | O app na máquina responde 200 em `/api/health` pelo pooler. Depois do merge, a publicação chega sozinha a `largo-app.vercel.app`; cenários 3 e 4 | 2 |
| 4 | [#33](https://github.com/TheoOdawara/largo/issues/33) | Construir o design system | Tokens, base, fonte, ícones, marca, tema, componentes, menu e `/components` | Cenários 5, na página de componentes, e 6 | 3 |
| 5 | [#34](https://github.com/TheoOdawara/largo/issues/34) | Entrar com senha e código | Bloqueio em `hooks.server.ts`, primeiro acesso, entrada, sessão, "Hoje" e "Ajustes" com o botão "Sair" | Cenários 5 e 7 a 14 e, no 15, a volta à entrada. Depois do merge, o dono cria a conta no site e entra pelo celular | 4 |
| 6 | [#35](https://github.com/TheoOdawara/largo/issues/35) | Trocar senha e autenticador | Os dois diálogos de "Ajustes" e "Sair de todos" | Cenários 5, 16 e 17 e, no 18, a saída dos dois aparelhos. Depois do merge, cada troca funciona no site | 5 |
| 7 | [#36](https://github.com/TheoOdawara/largo/issues/36) | Instalar e abrir offline | Manifesto, ícones, service worker, "Sem conexão." nas telas, limpeza ao sair e aviso de versão nova | Cenários 5, 15 e 18 a 21. Depois do merge, o app abre em modo avião no celular do dono | 6 |
