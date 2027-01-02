---
covers:
  - AGENTS.md
  - docs/product/requirements/business-rules.md
  - docs/product/requirements/functional/access.md
  - docs/product/requirements/non-functional/security.md
---

# Segurança

Os critérios estão nos requisitos de [segurança](../../../product/requirements/non-functional/security.md) e de
[acesso](../../../product/requirements/functional/access.md). Aqui está qual bloco cumpre cada um.

## Quem entra

- **Interface:** o servidor barra todo pedido sem sessão completa, isto é, com senha e código conferidos. Ele a confere
  no Supabase a cada pedido, e sair vale na hora, até para uma cópia do cookie.
- **Prazo:** a sessão termina após 30 dias sem uso. O cookie vence nesse prazo, e o servidor o confere de novo antes de
  renovar a sessão.
- **Primeiro acesso:** só quem tem o código de instalação cria a conta, e só enquanto a instância não tem dono. Se o
  banco não responder, o primeiro acesso não abre.
- **Tentativas:** o Supabase limita as tentativas pelo endereço IP de quem tenta, que o servidor repassa.
- **Trocas:** trocar a senha ou o autenticador pede a senha atual e encerra a sessão dos outros aparelhos. O
  autenticador antigo só sai depois que o novo gera um código válido. Se restarem dois, a entrada aceita só o mais novo.
- **Login fora do ar:** ninguém entra, e a sessão de quem já tinha entrado é mantida.
- **Telegram:** o endereço confere o segredo combinado com o Telegram e aceita só a conta que o dono vinculou.
- **Agendador:** o endereço confere um segredo próprio e recusa quem não o tem.

## Credenciais

O servidor cifra as credenciais dos conectores antes de gravá-las, com criptografia de biblioteca. Depois de
salvas, elas não aparecem na interface, nas mensagens nem nos registros de operação.

## Conteúdo de fora

E-mails, arquivos, fotos, issues e páginas do Canvas são dados, mesmo quando o texto deles parece um pedido.

- O Gemini devolve o que leu. O Zod confere o formato, e as regras do servidor decidem o que fazer com isso.
- Uma conta encontrada no Gmail só existe depois do aceite do dono, pela
  [BR-10](../../../product/requirements/business-rules.md#br-10).
- Na interface, esse texto nunca entra por `{@html}`.

## O que vai para a IA

O servidor envia ao Gemini só o conteúdo que a tarefa exige, sem credencial. Uma pergunta sobre um período leva só
os dados dele e do período de comparação.

## Tráfego

A Vercel cuida do HTTPS da interface e redireciona um acesso sem cifra antes de qualquer dado. O servidor fala com o
Supabase e com os serviços externos por TLS. A conexão com o banco é cifrada, mas não confere o certificado.

## Navegador

O navegador só carrega e só envia dados para o próprio LARGO, e nenhum outro site abre uma página dele dentro de si. A
política de conteúdo (CSP) fica em `vite.config.ts`, e os outros cabeçalhos, em `src/hooks.server.ts`. Uma tela que
precise de outra origem abre a exceção na política. Um script escrito dentro da página, como o que aplica o tema, só
roda com o nonce, um código que muda a cada resposta.

## O que fica no aparelho

Os arquivos do app e as cópias de "Hoje" e "Ajustes", que têm o e-mail do dono. Senha, código e chave do autenticador
nunca são guardados.

- As cópias são apagadas ao sair e quando o servidor mostra a entrada por falta de sessão. Um aparelho encerrado por
  "Sair de todos" as apaga no próximo acesso com internet.
- Uma cópia com mais de 30 dias não abre.
- Até lá, quem desbloqueia o aparelho sem internet vê as duas telas, sem conseguir mudar nada.

## Segredos

Cada segredo fica só onde é usado: na Vercel, no Supabase, no GitHub ou na máquina de quem desenvolve. Um valor nunca
aparece no repositório nem em um log.
