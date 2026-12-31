---
covers:
  - AGENTS.md
  - docs/product/requirements/non-functional/reliability.md
---

# Cópia de segurança

Uma rotina diária no GitHub Actions copia o banco e os arquivos para o Google Drive do dono. O plano grátis do Supabase
não faz cópia.

1. A rotina exporta o banco e baixa os arquivos.
2. Ela cifra tudo antes de enviar. O repositório é público, e a cópia tem a vida financeira do dono.
3. Ela envia ao Drive e registra no banco a data da cópia.
4. O [servidor](server.md) avisa o dono no Telegram quando a última cópia passa de 24 horas.

## Limites

- A [permissão no Drive](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) é a que
  alcança só os arquivos que o LARGO criou.
- O projeto no Google Cloud usa o modo Pessoal. No modo de teste, o acesso expira em 7 dias. O modo é escolhido na
  criação e não muda depois.
- A chave que cifra a cópia fica nos segredos do GitHub e com o dono. Sem ela, a cópia não abre.

## Para mudar com segurança

Uma cópia só vale se ela volta. A restauração em uma instância nova tem prazo de 2 horas, como pede a
[confiabilidade](../../../product/requirements/non-functional/reliability.md#nfr-rel-03).
