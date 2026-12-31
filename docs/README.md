# Documentação do LARGO

O LARGO é um assistente pessoal: o dono larga nele uma foto, um áudio ou uma frase, e ele registra o gasto, a
conta ou a task.

## Mapa

| Pasta | O que tem |
| --- | --- |
| [Requisitos](product/requirements/README.md) | O que o LARGO precisa fazer, com regras de negócio e glossário |
| [Design system](product/design/README.md) | Marca, tokens, componentes e telas de referência |

A stack, a arquitetura e o roadmap ainda serão definidos. As convenções do repositório estão no `AGENTS.md`, na raiz.

## Site local

O site mostra estas páginas com menu, busca e exportação para PDF. Ele roda só no computador de quem o abre, em
`http://localhost:8000`, e precisa do [uv](https://docs.astral.sh/uv/):

```shell
uvx zensical==0.1.8 serve --open
```
