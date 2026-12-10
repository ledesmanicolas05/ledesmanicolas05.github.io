---
title: rankingNuzlol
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
    alt: Tabla del ranking Nuzlol con el equipo, la línea y el estado de cada jugador
  - src: ../../assets/projects/ranking-nuzlol/history.png
    alt: Desafío en curso con el equipo de campeones y las partidas del jugador
  - src: ../../assets/projects/ranking-nuzlol/retoq.png
    alt: Lobby del Reto-Q con los jugadores esperando para empezar
  - src: ../../assets/projects/ranking-nuzlol/profile-2.png
    alt: Perfil de otro jugador con su rango en SoloQ y Flex
tech: [Python, Flask, PostgreSQL, SQLAlchemy, JavaScript, HTML, CSS, Riot API, Linux, Caddy]
highlights:
  - Sincroniza partidas y rangos desde la API de Riot con un worker en segundo plano.
  - Desafío Nuzlocke con ruleta de línea, selector de campeones y reglas de eliminación.
  - Reto-Q que arranca solo cuando todos los jugadores confirman que están listos.
  - Desplegado en un servidor Linux propio, con HTTPS automático y base de datos en la nube.
links:
  live: https://204-216-140-124.sslip.io
  repo: https://github.com/ledesmanicolas05/rankingNuzlol
accent: '#c8aa6e'
---
