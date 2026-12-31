# Componentes

| Componente | Base | Estados e regras |
| --- | --- | --- |
| Botão | `<button>` | Principal e discreto. Normal, sobre, foco, pressionado e desabilitado; ao pressionar, o principal afunda 3 px |
| Botão de ícone | `<button>` | Os do botão discreto. Tem nome acessível |
| Marcador | `<input type="checkbox">` | Aberto e concluído, com foco. Desenho de 28 px e alvo de toque de 44 px |
| Campo de texto | `<label>` e `<input>` | Normal, foco, desabilitado e inválido. O erro aparece embaixo e é ligado por `aria-describedby` |
| Seletor | `<label>` e `<select>` | Os mesmos do campo de texto |
| Painel | `<section>` | Título e, à direita, total ou ação |
| Linha de lista | `<li>` | Título e origem à esquerda, valor e prazo à direita; colunas alinhadas entre os grupos |
| Ícone de categoria | `<svg>` | As nove cores da [tabela de categorias](tokens.md#categorias); o nome sempre acompanha em texto |
| Barra de progresso | `<progress>` | Normal e acima do limite; o valor sempre acompanha em texto |
| Aviso | `popover` | No topo. Some após 6 segundos, exceto com o ponteiro ou o foco nele. Um aviso novo substitui o anterior |
| Diálogo | `<dialog>` | Fecha com `Esc`, no fundo e em "Cancelar"; o foco volta para o que o abriu |
| Estado da tela | HTML e CSS | Carregando, vazio, erro e sem conexão, com ação opcional |

O aviso de versão nova é a exceção ao tempo: diz "Há uma versão nova do LARGO.", tem as ações "Atualizar" e "Fechar" e
fica até uma delas. Fechado, volta na próxima abertura.

Um item de lista mantém o mesmo elemento ao mudar de lugar, para o foco e a animação o acompanharem.

## Menu

O menu é lateral a partir de 761 px de largura e inferior até 760 px. O app só mostra telas que existem.

| Largura | Itens |
| --- | --- |
| Computador | Hoje e Jornada; em Dinheiro, Mês, Lançamentos, Contas a pagar e Próximos meses; em Tempo, Tasks e Agenda |
| Celular | Hoje, Dinheiro, Largar, Tasks e Jornada |

As telas são conferidas em 360, 820, 1440 e 1920 px, sem rolagem horizontal da página.

## Tema

O tema segue o do sistema até a pessoa trocar pelo botão. A escolha fica guardada no aparelho e vale na próxima abertura,
sem piscar o tema anterior. O botão fica ao lado da logo no menu lateral e no topo da página no celular.
