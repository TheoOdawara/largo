# Segurança

**Característica (ISO/IEC 25010:2023):** `SEC`

Como os dados e as chaves do dono são protegidos.

<a id="nfr-sec-01"></a>

## NFR-SEC-01 — Credenciais protegidas

O sistema deve guardar as credenciais dos conectores cifradas e nunca exibi-las depois de salvas.

**Critérios de aceite**

- **NFR-SEC-01.1** — Em uma cópia dos dados armazenados, 0 credencial aparece em texto legível.
- **NFR-SEC-01.2** — Na interface, nas mensagens e nos registros de operação, 0 credencial aparece depois de salva.

| Atributo | Valor |
| --- | --- |
| Justificativa | As chaves dão acesso aos bancos, ao e-mail e à agenda. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-sec-02"></a>

## NFR-SEC-02 — Conteúdo externo não dá ordens

O sistema deve tratar o conteúdo de e-mails, arquivos, fotos, issues e páginas do Canvas como dado, nunca como pedido do dono.

**Critérios de aceite**

- **NFR-SEC-02.1** — Em um conjunto de ao menos 20 conteúdos com instruções escondidas, 0 causa a criação, a alteração, a exclusão ou o envio de algo que a instrução pedia.

| Atributo | Valor |
| --- | --- |
| Justificativa | Qualquer pessoa pode mandar um e-mail ao dono com um texto que tenta comandar a IA. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-sec-03"></a>

## NFR-SEC-03 — Só o necessário vai para a IA

O sistema deve enviar ao provedor de IA somente o conteúdo que a tarefa exige.

**Critérios de aceite**

- **NFR-SEC-03.1** — Em 100% dos envios, não há credencial.
- **NFR-SEC-03.2** — Uma pergunta sobre um período envia apenas dados desse período e do período de comparação.
- **NFR-SEC-03.4** — Os termos do provedor de IA, no plano usado pela instância, excluem o uso do conteúdo enviado para melhorar os produtos dele.

| Atributo | Valor |
| --- | --- |
| Justificativa | O dono aceitou uma IA externa com essa condição. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |

<a id="nfr-sec-04"></a>

## NFR-SEC-04 — Acesso só de leitura

O sistema deve acessar bancos, Canvas, Gmail e GitHub somente para leitura.

**Critérios de aceite**

- **NFR-SEC-04.1** — Em cada serviço que oferece uma permissão só de leitura, é ela a permissão pedida.
- **NFR-SEC-04.2** — Em 100% das operações nesses serviços, nada é criado, alterado, enviado ou apagado.

| Atributo | Valor |
| --- | --- |
| Justificativa | Um erro do LARGO não pode mover dinheiro nem mexer no e-mail ou no trabalho do dono. |
| Origem | Dono, kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M2 |
| Desde | v1.0.0 |

<a id="nfr-sec-05"></a>

## NFR-SEC-05 — Tráfego cifrado

O sistema deve cifrar toda comunicação entre a interface, a instância e os serviços externos.

**Critérios de aceite**

- **NFR-SEC-05.1** — 100% das conexões usam TLS 1.2 ou mais novo; um acesso sem cifra é redirecionado antes de qualquer dado.

| Atributo | Valor |
| --- | --- |
| Justificativa | Os dados passam por redes que o dono não controla. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
