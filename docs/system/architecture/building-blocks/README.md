# Blocos

![Contêineres do LARGO e os sistemas com que falam](../diagrams/containers.drawio.svg)

| Bloco | Tecnologia | Responsabilidade | Fala com | Marco |
| --- | --- | --- | --- | --- |
| [Interface](interface.md) | Svelte | Mostra e corrige os registros no navegador | Servidor (HTTPS) | M1 |
| [Servidor](server.md) | SvelteKit | Atende a interface e o Telegram, processa a fila e envia os avisos | Banco (SQL); Login, Arquivos, Telegram, Gemini e conectores (HTTPS) | M1 |
| [Banco](supabase.md#banco) | Supabase Postgres | Guarda os registros e a fila, e chama o servidor na hora certa | Servidor (HTTPS) | M1 |
| [Login](supabase.md#login) | Supabase Auth | Guarda a conta do dono e as sessões | Ninguém: só responde | M1 |
| [Arquivos](supabase.md#arquivos) | Supabase Storage | Guarda as fotos e os arquivos originais | Ninguém: só responde | M1 |
| [Cópia de segurança](backup.md) | GitHub Actions | Copia o banco e os arquivos uma vez por dia | Banco (SQL), Arquivos (API do S3), Google Drive (HTTPS) | M1 |
