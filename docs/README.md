# Documentação do LARGO

O LARGO é um assistente pessoal: o dono larga nele uma foto, um áudio ou uma frase, e ele registra o gasto, a
conta ou a task.

## Mapa

| Pasta | O que tem |
| --- | --- |
| [Requisitos](product/requirements/README.md) | O que o LARGO precisa fazer, com regras de negócio e glossário |
| [Design system](product/design/README.md) | Marca, tokens, componentes e telas de referência |
| [Roadmap](product/roadmap/README.md) | Os épicos de cada marco e os requisitos que cobrem |
| [Specs](specs/sign-in.md) | O que cada épico entrega, com as regras e os critérios de aceite, antes do código |
| [Arquitetura](system/architecture/README.md) | As partes do sistema, como conversam e onde rodam |

A stack e as convenções do repositório estão no `AGENTS.md`, na raiz. Os comandos para instalar, abrir e conferir o app
estão em `.agents/skills/gates/SKILL.md`.

## Site local

O site mostra estas páginas com menu, busca e exportação para PDF. Ele roda só no computador de quem o abre, em
`http://localhost:8000`, e precisa do [uv](https://docs.astral.sh/uv/):

```shell
uvx zensical==0.1.8 serve --open
```
