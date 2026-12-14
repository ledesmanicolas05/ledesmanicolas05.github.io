---
title: rankingNuzlol
displayUrl: nuzlol.duckdns.org
summary: >-
  Plataforma web para un grupo de amigos que juega League of Legends. Lleva un
  ranking con datos reales de la API de Riot y propone desafíos propios: un
  Nuzlocke en Flex, el reto Reto-Q en SoloQ y una tienda de cosméticos con
  puntos ganados jugando.
type: web-app
status: live
year: 2026
order: 1
featured: true
cover: ../../assets/projects/ranking-nuzlol/profile.png
coverAlt: Perfil de un jugador en rankingNuzlol, con su rango en SoloQ y Flex y su equipo del desafío
gallery:
  - src: ../../assets/projects/ranking-nuzlol/ranking.png
    alt: Ranking del grupo con el podio, las rachas de victorias y los movimientos del Nuzlocke
    altEn: The group ranking with the podium, win streaks and Nuzlocke activity feed
  - src: ../../assets/projects/ranking-nuzlol/history.png
    alt: Desafío en curso con el equipo de campeones, el cementerio y las partidas del jugador
    altEn: A challenge in progress with the champion pool, the graveyard and the player's matches
  - src: ../../assets/projects/ranking-nuzlol/retoq.png
    alt: Lobby del Reto-Q con los jugadores esperando para empezar
    altEn: The Reto-Q lobby with players waiting to start
  - src: ../../assets/projects/ranking-nuzlol/profile-2.png
    alt: "Perfil de otro jugador con cosméticos de la tienda: marco, título y fondo"
    altEn: "Another player's profile with shop cosmetics: frame, title and banner"
tech: [Python, Flask, PostgreSQL, SQLAlchemy, JavaScript, HTML, CSS, Riot API, Linux, Caddy]
highlights:
  - Sincroniza partidas y rangos desde la API de Riot con un worker en segundo plano.
  - Desafío Nuzlocke con ruleta de línea, selector de campeones y reglas de eliminación.
  - Reto-Q que arranca solo cuando todos los jugadores confirman que están listos.
  - Desplegado en un servidor Linux propio, con HTTPS automático y base de datos en la nube.
links:
  live: https://nuzlol.duckdns.org
  repo: https://github.com/ledesmanicolas05/rankingNuzlol
en:
  summary: >-
    A web platform for a group of friends who play League of Legends. It keeps a
    ranking with live data from the Riot API and runs its own challenges: a
    Nuzlocke in Flex, the Reto-Q in SoloQ and a cosmetics shop paid with points
    earned by playing.
  coverAlt: A player's profile on rankingNuzlol, with their SoloQ and Flex rank and challenge team
  highlights:
    - Syncs matches and ranks from the Riot API with a background worker.
    - Nuzlocke challenge with a lane roulette, champion picker and elimination rules.
    - Reto-Q only starts once every player confirms they are ready.
    - Deployed on my own Linux server, with automatic HTTPS and a cloud database.
accent: '#c8aa6e'
---
