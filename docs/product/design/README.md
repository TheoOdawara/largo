# Design system

A aparência do LARGO, sem depender da stack que o constrói.

- [Marca](brand/README.md): logo, samurai, ícones e fontes.
- [Tokens](tokens.md): cores nos dois temas, categorias e medidas.
- [Componentes](components.md): estados e regras de cada um, menu e tema.
- [`styles/`](styles/app.css): os tokens e parte dos componentes em CSS puro: botão, marcador, campo, diálogo, aviso e
  lista de contas.

## Princípios

- O tema escuro é cinza-azulado, nunca quase preto.
- Laranja é a cor de ação.
- Os avisos aparecem no topo da tela, nunca embaixo.
- O elemento nativo do HTML vem antes do JavaScript.
- Fora de `tokens.css`, nenhum CSS tem cor escrita direto, lê primitivo ou usa `!important`.
- O componente se adapta ao próprio espaço, e não à largura da tela.

## Telas de referência

![Hoje, no celular](screens/today-phone.png)

![Hoje, no tema claro](screens/today-light.png)

![Hoje, no tema escuro](screens/today-dark.png)

![Contas a pagar, no tema escuro](screens/bills-dark.png)
