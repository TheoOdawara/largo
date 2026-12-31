# Tokens

Esta página é a referência das cores e das medidas. O [`tokens.css`](styles/tokens.css) traz em CSS as que os estilos
de `styles/` usam.

As cores têm duas camadas. Os primitivos, como `--orange-500`, dizem o que a cor é; os papéis, como `--color-action`,
dizem para que ela serve. Componente só lê papéis.

## Papéis de cor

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

## Categorias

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

## Medidas

| Grupo | Valores |
| --- | --- |
| Texto | 14, 16 e 18 px; título de 24 a 28 px; número de destaque de 40 a 48 px |
| Espaço | 4, 8, 12, 16, 24 e 32 px |
| Cantos | 14 px em controles e 24 px em painéis |
| Controles | 44 px de altura mínima |
| Movimento | 180 ms |

Com `prefers-reduced-motion: reduce`, as transições têm duração zero.
