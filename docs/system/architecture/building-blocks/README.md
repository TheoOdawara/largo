# Blocos

![Contêineres do LARGO e os sistemas com que falam](../diagrams/containers.drawio.svg)

| Bloco | Tecnologia | Responsabilidade | Fala com | Marco |
| --- | --- | --- | --- | --- |
| [Front](web.md) | HTML, CSS e TypeScript | Mostra e corrige os registros no navegador | Servidor, pelo Caddy (JSON sobre HTTPS) | M1 |
| [Caddy](proxy.md) | Caddy | Cuida do HTTPS, entrega o front e repassa a API | Servidor (HTTP) | M1 |
| [Servidor](server.md) | Rust | Atende a API, conversa pelo Telegram, processa a fila e dispara os avisos | PostgreSQL (SQL), R2 (API do S3), Telegram, Gemini e conectores (HTTPS) | M1 |
| [PostgreSQL](database.md) | PostgreSQL | Guarda os registros | Ninguém: só responde | M1 |
| [Comprovantes](file-storage.md) | Cloudflare R2 | Guarda as fotos e os arquivos originais | Ninguém: só responde | M1 |
| [Backup](file-storage.md) | Cloudflare R2 | Guarda a cópia de segurança | Ninguém: só recebe e devolve a cópia | M1 |
