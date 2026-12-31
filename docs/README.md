# Documentação do LARGO

O LARGO é um assistente pessoal: o dono larga nele uma foto, um áudio ou uma frase, e ele registra o gasto, a
conta ou a task.

## Mapa

| Pasta | O que tem |
| --- | --- |
| [Produto](product/README.md) | O que o LARGO precisa fazer: requisitos, regras de negócio e glossário |

As decisões de stack, arquitetura e convenções estão no `AGENTS.md`, na raiz do repositório.

## Site local

O site mostra estas páginas com menu, busca e exportação para PDF. Ele roda só no computador de quem o abre, em
`http://localhost:8000`, e precisa do [uv](https://docs.astral.sh/uv/):

```shell
uvx zensical==0.1.8 serve --open
```
