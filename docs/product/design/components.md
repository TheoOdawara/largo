# Componentes

Eles ficam em `src/lib/ui/`, separados por assunto.

| Componente | Base | Estados e regras |
| --- | --- | --- |
| Botão | `<button>` | Principal, discreto e de perigo. Normal, sobre, foco, pressionado e desabilitado; ao pressionar, o principal afunda 3 px |
| Botão de ícone | `<button>` | Os do botão discreto. Tem nome acessível |
| Marcador | `<input type="checkbox">` | Aberto e concluído, com foco. Desenho de 28 px e alvo de toque de 44 px |
| Campo de texto | `<label>` e `<input>` | Normal, foco, desabilitado e inválido. O erro aparece embaixo e é ligado por `aria-describedby`. A variante de código tem números grandes, centralizados e espaçados |
| Seletor | `<label>` e `<select>` | Os mesmos do campo de texto. A lista aberta segue o app onde o navegador permite; nos outros, é a do sistema |
| Painel | `<section>` | Título e, à direita, total ou ação |
| Linha de lista | `<li>` | Título e origem à esquerda; à direita, valor e prazo ou um botão discreto. Colunas alinhadas entre os grupos |
| Cabeçalho da tela | `<header>` | O título da tela e, no celular, o botão de tema. Sem internet, "Sem conexão." aparece embaixo do título |
| Ícone de categoria | `<svg>` | Recebe o ícone e uma das nove [cores de categoria](tokens.md#categorias); o nome sempre acompanha em texto |
| Barra de progresso | `<progress>` | Normal e acima do limite; o valor sempre acompanha em texto |
| Aviso | `popover` | No topo. Some após 6 segundos, exceto com o ponteiro ou o foco nele, e a contagem recomeça quando eles saem. Um aviso novo substitui o anterior |
| Diálogo | `<dialog>` | Fecha com `Esc`, no fundo e em "Cancelar"; o foco volta para o que o abriu, e o conteúdo recomeça vazio. Quando um toque no fundo perderia algo que não volta, como o QR code do autenticador, só `Esc` e "Cancelar" fecham. Sem nada a confirmar, tem só um botão, como "Entendi" |
| Estado da tela | HTML e CSS | Carregando, vazio, erro e sem conexão. Carregando são blocos no lugar do conteúdo; os outros têm ícone, título, uma frase e ação opcional |
| [Cena](brand/README.md#cena) | HTML e SVG | O samurai, com ou sem texto |

Com um diálogo aberto, a página de fora fica inerte: um aviso não chega ao leitor de tela, e tocar nele fecha o diálogo.
O que acontece dentro do diálogo é avisado nele mesmo, como "Chave copiada.".

O aviso de versão nova é a exceção ao tempo: diz "Há uma versão nova do LARGO.", tem as ações "Atualizar" e "Fechar" e
fica até uma delas. Fechado, volta na próxima abertura. O de instalar também espera a escolha, mas não volta depois dela.

Um item de lista mantém o mesmo elemento ao mudar de lugar, para o foco e a animação o acompanharem.

## Menu

O menu é lateral a partir de 761 px de largura e inferior até 760 px. O app só mostra telas que existem.

| Largura | Itens |
| --- | --- |
| Computador | Registrar, em destaque no topo; Hoje e Jornada; em Dinheiro, Mês, Lançamentos, Contas a pagar e Próximos meses; em Tempo, Tasks e Agenda; no fim, Ajustes |
| Celular | Hoje, Dinheiro, Registrar, Tasks e Jornada |

As telas são conferidas em 360, 820, 1440 e 1920 px, sem rolagem horizontal da página.

## Tema

O tema segue o do sistema até a pessoa trocar pelo botão. A escolha fica guardada no aparelho e vale na próxima abertura,
sem piscar o tema anterior. Escolher o tema que o sistema já usa apaga a escolha, e o app volta a segui-lo.

O botão mostra o tema para o qual ele muda: o sol no escuro e a lua no claro. Ele fica ao lado da logo no menu lateral e
no topo da página no celular.
