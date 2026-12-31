---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/security.md
---

# Caddy

A única entrada da interface. Recebe tudo o que o navegador pede e decide para onde vai.

| Pedido | Destino |
| --- | --- |
| `/api` | [Servidor](server.md) |
| Qualquer outro caminho | Arquivos do [front](web.md) |

O front e a API ficam no mesmo endereço. O Caddy cuida do HTTPS e redireciona um acesso sem cifra antes de
qualquer dado, como pede o [tráfego cifrado](../../../product/requirements/non-functional/security.md#nfr-sec-05).

## Limites

- O Caddy não confere a sessão do dono. Quem confere é o servidor.
- Ele não guarda dado do dono.
