---
covers:
  - AGENTS.md
  - docs/product/requirements/overview.md
---

# Arquitetura

O LARGO recebe do dono uma foto, um áudio ou uma frase e grava o gasto, a conta ou a task. Cada pessoa tem a
própria instância, com os próprios dados e as próprias chaves.

As metas de qualidade estão nos requisitos de
[adequação funcional](../../product/requirements/non-functional/functional-suitability.md),
[desempenho](../../product/requirements/non-functional/performance-efficiency.md),
[interação](../../product/requirements/non-functional/interaction-capability.md),
[confiabilidade](../../product/requirements/non-functional/reliability.md),
[segurança](../../product/requirements/non-functional/security.md) e
[flexibilidade](../../product/requirements/non-functional/flexibility.md). As restrições estão na
[visão geral](../../product/requirements/overview.md), e os termos, no
[glossário](../../product/requirements/glossary.md).

## Contexto

![Contexto do LARGO: o dono, o Telegram, o Gemini e os conectores](diagrams/context.drawio.svg)

| Quem | O que passa | Marco |
| --- | --- | --- |
| Dono | Conversa pelo Telegram; consulta e corrige pela interface | M1 |
| Telegram | Entrega mensagens, fotos, áudios e arquivos do dono; recebe respostas e avisos | M1 |
| Gemini | Recebe textos, fotos, arquivos e voz; devolve o que leu | M1 |
| Google Drive | Recebe a cópia de segurança e, no M4, a dos comprovantes | M1 |
| Pluggy | Entrega contas, cartões, movimentos e investimentos dos bancos autorizados | M2 |
| Google Agenda | Entrega os eventos; recebe os que o dono cria, altera ou cancela | M3 |
| Canvas | Entrega atividades, notas, comunicados e materiais das matérias | M4 |
| Gmail | Entrega os e-mails recebidos | M4 |
| GitHub | Entrega as issues e os PRs atribuídos ao dono | M4 |

## Estratégia

| Escolha | O que ela resolve |
| --- | --- |
| Telas e servidor em um app SvelteKit | Um projeto só, com os mesmos tipos dos dois lados. |
| Banco, login, arquivos, fila e agendador no Supabase | Quem instala uma instância configura um serviço no lugar de cinco. |
| Só o servidor acessa o Supabase | Os dados ficam atrás de uma porta só, e não de uma regra de acesso por tabela. |
| Nada depende de um processo ligado | O servidor dorme sem uso e cabe no plano gratuito. Quem o acorda é um acesso, uma mensagem ou o agendador. |
| Fila no mesmo banco dos registros | Gravar o gasto e dar baixa na mensagem acontecem juntos ou não acontecem. |
| Regras de dinheiro em funções puras | As regras são testadas sem nenhum serviço ligado. |
| Gemini, Telegram, arquivos e relógio por interface | O teste troca cada um por uma versão falsa. |

As convenções estão no `AGENTS.md`, na raiz do repositório. O projeto não tem ADR.

## Conteúdo

- [Blocos](building-blocks/README.md): cada parte do sistema e com quem ela fala.
- [Cenários](runtime/README.md): o caminho de uma foto, de um aviso e dos movimentos do banco.
- [Implantação](deployment.md): onde cada bloco roda e como uma versão é entregue.
- [Conceitos](concepts/README.md): segurança, serviços externos, fila e avisos.
- [Riscos](risks.md): o que pode falhar e com qual consequência.
