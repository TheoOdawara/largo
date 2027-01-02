# Changelog

## [5.0.0] - 2027-01-01

O desenho de "Lançar e ver o mês" fechou regras que os requisitos não previam ou contradiziam, e o sentido de algumas
muda. Pedido na [#47](https://github.com/TheoOdawara/largo/issues/47).

### Added

- `FR-FIN-01.3`, `FR-FIN-01.4` e `FR-FIN-01.5`: corrigir, arquivar e trazer de volta contas e cartões.
- `FR-FIN-02.2` e `FR-FIN-02.3`: trocar a fatura de uma compra e registrar um estorno.
- `FR-FIN-17.3`: depois de 30 dias sem contato, o aparelho apaga os dados e mantém a fila.
- `FR-FIN-18.6`: mudar categorias, contas e cartões sem internet.
- "Estorno", no glossário.

### Changed

- `BR-05`: o estorno abate a categoria que o dono escolher, e não a da compra original.
- `BR-09` e `FR-FIN-01.2`: um ganho sem meio de pagamento usa dinheiro vivo quando o padrão é um cartão.
- `FR-FIN-05.2`: só se unem categorias do mesmo tipo.
- `FR-FIN-17.1`: a consulta sem internet vale por até 30 dias.
- `FR-FIN-18`: passa a se chamar "Lançar e cadastrar sem internet".
- `FR-FIN-18.3`: entre dois aparelhos, vale a última mudança de cada dado, e não a do lançamento inteiro.
- "Lançamento" e "Categoria", no glossário.

## [4.0.0] - 2027-01-01

O dono fica sem internet no dia a dia e pediu para continuar usando o LARGO. A conversa também passa a existir na
interface, e por isso o escopo muda. Pedido na [#39](https://github.com/TheoOdawara/largo/issues/39).

### Added

- `FR-FIN-17` e `FR-FIN-18`: consultar e mudar lançamentos sem internet.
- `FR-CHT-07`, `FR-CHT-08` e `FR-CHT-09`: conversar pela interface e deixar mensagem na fila.
- `FR-ACC-01.3` e `FR-ACC-01.4`: o que acontece com os dados e a fila do aparelho quando a sessão termina.
- "Fila", no glossário, e a restrição do envio com o site fechado, na [visão geral](overview.md).

### Changed

- Escopo, [visão geral](overview.md) e "Conversa", no glossário: a conversa deixa de ser só no Telegram.
- `NFR-REL-02.1`: vale também para a mensagem enviada pela interface.

## [3.0.1] - 2026-12-31

A hospedagem escolhida desliga a instância quando ninguém a usa. Nenhum requisito muda.

### Changed

- [Visão geral](overview.md): a instância dorme sem uso, em vez de ficar ligada o tempo todo.

## [3.0.0] - 2026-12-31

Dois itens do M1 dependiam dos conectores e dos bancos, que só chegam no M2, e passam para lá.

### Added

- `FR-BNK-02.3`: a correção ou a exclusão feita pelo dono continua valendo depois da atualização do banco. Vem do
  `FR-FIN-03.2`.

### Changed

- `NFR-SEC-01`: do M1 para o M2, junto com a ligação dos conectores.

### Removed

- `FR-FIN-03.2`: levado para o `FR-BNK-02.3`. O número não é reutilizado.

## [2.0.0] - 2026-12-31

A voz passa a ir para o provedor de IA, a pedido do dono: transcrever na instância exigiria uma máquina maior
para economizar pouco.

### Changed

- [Visão geral](overview.md): o provedor de IA também lê as mensagens de voz.

### Removed

- `NFR-SEC-03.3`: transcrição de voz na própria instância, sem envio de áudio para fora. O número não é reutilizado.

## [1.1.0] - 2026-12-31

O dono respondeu às questões Q-01 a Q-03: provedor de IA e transcrição de voz, token do Canvas e bancos do M2.

### Added

- `FR-CON-02.3`: aviso antes de uma credencial expirar.
- `NFR-SEC-03.3`: transcrição de voz na própria instância.
- `NFR-SEC-03.4`: provedor de IA que não usa o conteúdo enviado para melhorar os produtos dele.

### Changed

- Restrições e premissas da visão geral.

### Removed

- Questões `Q-01`, `Q-02` e `Q-03`, respondidas.

## [1.0.0] - 2026-12-31

Primeira versão, levantada no kickoff com o dono do produto.

### Added

- `FR-CHT-01` a `FR-CHT-06`
- `FR-FIN-01` a `FR-FIN-16`
- `FR-BNK-01` a `FR-BNK-06`
- `FR-TSK-01` a `FR-TSK-07`
- `FR-NTF-01` a `FR-NTF-08`
- `FR-CON-01` a `FR-CON-06`
- `FR-CVS-01` a `FR-CVS-05`
- `FR-ACC-01` e `FR-ACC-02`
- `NFR-FUNC-01`, `NFR-PERF-01`, `NFR-PERF-02`, `NFR-INTR-01` a `NFR-INTR-03`, `NFR-REL-01` a `NFR-REL-03`,
  `NFR-SEC-01` a `NFR-SEC-05` e `NFR-FLEX-01`
- `BR-01` a `BR-11`
