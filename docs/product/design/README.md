# Design system

A aparência do LARGO. Os valores e os componentes estão no código, e estas páginas dizem para que cada um serve.

- [Marca](brand/README.md): logo, samurai, cena, ícones e fonte.
- [Tokens](tokens.md): papéis das cores, categorias e medidas.
- [Componentes](components.md): estados e regras de cada um, menu e tema.

A página `/components`, aberta com `pnpm dev`, mostra todos os componentes funcionando.

## Princípios

- O tema escuro é cinza-azulado, nunca quase preto.
- Laranja é a cor de ação.
- Os avisos aparecem no topo da tela, nunca embaixo.
- O elemento nativo do HTML vem antes do JavaScript.
- Fora de `tokens.css`, nenhum CSS tem cor escrita direto, lê primitivo ou usa `!important`.
- O componente se adapta ao próprio espaço, e não à largura da tela.

## Telas de referência

No app, o botão "Largar" das telas se chama "Registrar", e o menu lateral tem a cor dos painéis também no tema escuro.

![Hoje, no celular](screens/today-phone.webp)

![Hoje, no tema claro](screens/today-light.webp)

![Hoje, no tema escuro](screens/today-dark.webp)

![Contas a pagar, no tema escuro](screens/bills-dark.webp)
