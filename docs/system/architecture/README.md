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
| Pluggy | Entrega contas, cartões, movimentos e investimentos dos bancos autorizados | M2 |
| Google Agenda | Entrega os eventos; recebe os que o dono cria, altera ou cancela | M3 |
| Canvas | Entrega atividades, notas, comunicados e materiais das matérias | M4 |
| Gmail | Entrega os e-mails recebidos | M4 |
| Google Drive | Recebe a cópia dos comprovantes | M4 |
| GitHub | Entrega as issues e os PRs atribuídos ao dono | M4 |

## Estratégia

| Escolha | O que ela resolve |
| --- | --- |
| Um executável em Rust, com threads e sem `async` | A API, o Telegram, a fila e os avisos ficam em um processo só. |
| Regras de dinheiro e de tasks sem banco, rede nem HTTP | As regras são testadas sem nenhum serviço ligado. |
| O que é externo e o relógio entram por `trait` | O teste troca cada um por uma versão falsa. |
| Front sem framework, montado no navegador | O servidor responde só JSON em `/api`. |
| Front e `/api` no mesmo endereço, atrás do Caddy | O HTTPS fica em um lugar só. |
| Comprovantes no R2, com caminho e hash no banco | O banco guarda registros, e o R2 guarda arquivos. |

As escolhas estão registradas no `AGENTS.md`, na raiz do repositório. O projeto não tem ADR.

## A decidir

| Questão | Onde aparece |
| --- | --- |
| Em que máquina a instância roda | [Implantação](deployment.md) |
| Como uma tag nova chega à instância | [Implantação](deployment.md#entrega) |
| Se o servidor busca as mensagens do Telegram ou se o Telegram as envia | [Servidor](building-blocks/server.md) |
| Onde a fila guarda as mensagens que ainda não processou | [Fila e avisos](concepts/queue-and-scheduling.md) |
| O que executa a cópia de segurança | [Armazenamento](../data-model/storage.md) |

## Conteúdo

- [Blocos](building-blocks/README.md): cada parte do sistema e com quem ela fala.
- [Cenários](runtime/README.md): o caminho de uma foto, de um aviso e dos movimentos do banco.
- [Implantação](deployment.md): onde cada bloco roda e como uma versão é entregue.
- [Conceitos](concepts/README.md): segurança, serviços externos, fila e avisos.
- [Riscos](risks.md): o que pode falhar e com qual consequência.
