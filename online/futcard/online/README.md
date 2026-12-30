# Futebol de Cartas, online

Jogo de cartas de futebol para dois jogadores, cada um no seu navegador. Funciona em qualquer pessoa com o link, sem login.

## Como funciona
Os dois navegadores rodam o mesmo motor de jogo com a mesma semente aleatória (sorteio do draft, dados, compra de cartas). Só as **decisões** dos jogadores (carta jogada, quadrante escolhido, reação etc.) passam pelo servidor, numa lista ordenada. Quem recarrega a página volta à partida repetindo essa lista.

* `index.html`: o jogo (modo contra o computador e modo online).
* `api/room.js`: função serverless da Vercel. Cria salas, entra nelas e guarda a lista de lances.
* Armazenamento: Redis via API REST (Upstash), só com `fetch`, sem dependências npm.

## Publicar na Vercel
1. Suba esta pasta para um repositório no GitHub e importe na Vercel (Framework Preset: **Other**, sem build).
2. Na Vercel, abra **Storage** (ou **Marketplace**) e adicione **Upstash for Redis** ao projeto. Isso cria as variáveis de ambiente `KV_REST_API_URL` e `KV_REST_API_TOKEN` (o código também aceita `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`).
3. Faça um novo deploy. Abra o site, clique em **Criar sala** e mande o link (`?sala=CÓDIGO`) para o amigo.

Salas expiram em 6 horas sem atividade. O plano gratuito do Upstash costuma bastar para jogos entre amigos (cada partida usa algumas centenas de comandos; o navegador consulta o servidor a cada 0,7 s apenas enquanto espera o adversário).

## Limitações
* **Trapaça possível:** como os dois navegadores rodam o jogo inteiro, quem abrir o console pode ver a mão do adversário. Para jogar entre amigos é aceitável; evitar isso exigiria rodar o motor no servidor.
* As duas pessoas precisam usar a mesma versão do `index.html`. Depois de um deploy novo, partidas em andamento devem ser reiniciadas.
* Se alguém abandonar a partida, o outro fica aguardando. Não há tempo limite de turno.

## Testar localmente
```
node dev/dev_server.js          # abre http://127.0.0.1:3111 com um Redis simulado em memória
python3 dev/gen_engine.py && node dev/t_lock.js   # simula partidas completas entre dois "navegadores" e confere se terminam idênticas
```
