# Tokens

As cores e as medidas do LARGO são variáveis CSS, com os valores em `src/lib/styles/tokens.css`.

As cores têm duas camadas. Os primitivos, como `--orange-500`, dizem o que a cor é; os papéis, como `--color-action`,
dizem para que ela serve, e cada um tem um valor no tema claro e outro no escuro. Componente só lê papéis.

## Papéis de cor

| Papel | Uso |
| --- | --- |
| `--color-page` | Fundo da página |
| `--color-surface` | Fundo de painel, menu, diálogo e aviso |
| `--color-surface-soft` | Destaque leve sobre um painel, como o item do menu com o ponteiro em cima |
| `--color-line` | Divisões e bordas que só separam |
| `--color-control` | Borda de campo e de marcador |
| `--color-text` | Texto |
| `--color-text-muted` | Texto de apoio: rótulo, origem e prazo |
| `--color-action` | Fundo do botão principal e barra de progresso |
| `--color-action-edge` | Borda de baixo do botão principal, que some quando ele afunda |
| `--color-on-action` | Texto sobre `--color-action` |
| `--color-selected` | Fundo do item escolhido, no menu e no seletor |
| `--color-link` | Texto que é ação: botão discreto e item atual do menu |
| `--color-danger` | Erro, atraso, limite estourado e ação de perigo |
| `--color-success` | Texto de algo que deu certo |
| `--color-checked` | Marcador concluído |
| `--color-on-checked` | Desenho sobre `--color-checked` |
| `--color-backdrop` | Página atrás de um diálogo |
| `--color-focus` | Contorno de foco |
| `--color-scene` | Céu da cena do samurai |
| `--color-track` | Trilho da barra de progresso e blocos da tela carregando |

Texto tem contraste mínimo de 4,5:1 com o fundo; ícone e borda de controle, de 3:1. O logo, o samurai e a cena têm
cores próprias, dentro do desenho.

## Categorias

Cada cor de categoria é um par: `--color-category-blue` pinta o ícone, e `--color-category-blue-soft`, o fundo dele. A
cor não depende do nome da categoria, que o dono pode mudar.

| Registro | Cor | Ícone |
| --- | --- | --- |
| Moradia | `blue` | `house` |
| Mercado | `green` | `cart` |
| Educação | `brown` | `book` |
| Transporte | `yellow` | `car` |
| Lazer | `pink` | `ticket` |
| Saúde | `teal` | `heart` |
| Outros | `gray` | `box` |
| Ganho | `orange` | `coin` |
| Task | `orange` | `task` |
| Evento | `sky` | `calendar` |

## Medidas

| Grupo | Variáveis | Uso |
| --- | --- | --- |
| Texto | `--text-sm`, `-md`, `-lg`, `-title` e `-figure` | Apoio, corpo, título de painel, título de tela e número de destaque. Os dois últimos crescem com a tela |
| Espaço | `--space-1` a `--space-8` | O número conta passos de 4 px |
| Cantos | `--radius-control` e `--radius-panel` | Controles e painéis |
| Controles | `--size-control` | Altura mínima de tudo que se toca |
| Sombra | `--shadow-float` | O que flutua sobre a página: aviso, diálogo e lista do seletor |
| Movimento | `--duration` e `--ease-out` | Duração e ritmo das transições. Com `prefers-reduced-motion: reduce`, a duração é zero |
