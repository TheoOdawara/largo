# Marca

## Logo

O nome em Dela Gothic One com o kabuto, o capacete do samurai. As letras já estão convertidas em traçado, então a fonte
não é carregada. `src/lib/assets/logo.svg` tem as cores dos dois temas.

O ícone do app é o kabuto sobre `#ddf1fa`. Na versão `maskable`, o símbolo cabe no círculo dos 80% centrais, que o
Android nunca corta. Os arquivos ficam em `static/`, em SVG e WebP. Só o do iPhone, `apple-touch-icon.png`, é PNG, o
formato que a Apple documenta para ele.

A barra do sistema tem a cor do fundo da página e acompanha o tema escolhido no botão.

## Samurai

O samurai veste armadura índigo. No tema escuro, ele vira o samurai das sombras. `src/lib/assets/samurai.svg` tem os
dois em um desenho só.

Na troca para o escuro, a armadura escurece, os olhos acendem e a sombra começa a subir da armadura. Cada fiapo nasce na
borda dela, sobe e se apaga no próprio tempo, sem forma fixa atrás do corpo. Com `prefers-reduced-motion: reduce`, a
troca é imediata e a sombra fica parada.

A [lua sangrenta](samurai-blood-moon.svg) aparece só em momentos raros. Ela e a evolução do samurai são do jogo, com
pontos, níveis, missões e Jornada, que ainda não está nos requisitos.

## Cena

O samurai fica sempre em uma cena, com céu, colinas e, no tema escuro, a lua. Um título e uma frase podem dividir a cena
com ele: ao lado, quando há espaço, ou em cima.

## Ícones e texto

Os ícones estão em um arquivo só, `src/lib/assets/icons.svg`. O texto da interface é em Gabarito, servida pelo próprio
app com `font-display: swap`. Até ela chegar, aparece a fonte do sistema com as medidas ajustadas às da Gabarito.
