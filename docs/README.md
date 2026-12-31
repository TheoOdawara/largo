# Documentação do LARGO

O LARGO é um assistente pessoal: o dono larga nele uma foto, um áudio ou uma frase, e ele registra o gasto, a
conta ou a task.

## Mapa

| Pasta | O que tem |
| --- | --- |
| [Produto](product/README.md) | O que o LARGO precisa fazer: requisitos, regras de negócio e glossário; e o roadmap, com os épicos e os sprints |
| [Specs](specs/foundation.md) | O que cada épico entrega, com as regras e os critérios de aceite, antes do código |
| [Sistema](system/README.md) | Como o LARGO é construído: arquitetura e modelo de dados |

As decisões de stack, arquitetura e convenções estão no `AGENTS.md`, na raiz do repositório.

## Leitores

| Leitor | O que lê |
| --- | --- |
| Time | [Requisitos](product/requirements/README.md) e [roadmap](product/roadmap/README.md) |
| Desenvolvedor | [Arquitetura](system/architecture/README.md) e [modelo de dados](system/data-model/README.md) |

Quem está fora do projeto, leigo ou engenheiro, ganha a pasta `presentation/` quando o M1 funcionar: até lá, tudo o
que ela mostraria é planejado.

## Site local

O site mostra estas páginas com menu, busca e exportação para PDF. Ele roda só no computador de quem o abre, em
`http://localhost:8000`, e precisa do [uv](https://docs.astral.sh/uv/):

```shell
uvx zensical==0.1.8 serve --open
```
