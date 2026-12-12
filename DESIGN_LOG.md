# Design log

Rediseño del portfolio con un loop de crítica: construir, revisar en el navegador
(escritorio y celular), puntuar cuatro pilares y repetir hasta que todos lleguen a 9,5.

## Dirección de arte

**Bitácora nocturna.** Oscuro y sobrio, elegido por Nicolás entre tres opciones.

- **Color:** carbón plano `#0e0e0d`, tinta hueso `#ece7dc`, un solo acento ámbar
  `#e8a33d` usado con moderación. Sin degradados, orbes ni brillos.
- **Tipografía:** Instrument Serif para títulos (cursiva en lugar de texto con
  degradado), Inter Tight para leer, JetBrains Mono para datos.
- **Grilla:** 12 columnas asimétricas con filetes finos; el texto angosto de un lado
  y el trabajo ancho del otro, alternando por proyecto.
- **Material visual:** solo propio (avatar, foto, capturas reales de las apps). Sin stock.
- **Se mantiene, restilado:** la moneda que gira y empuja los chips, la barra que se
  integra arriba y sigue al bajar, y la galería que intercambia capturas.

## Ronda 1

**Construido**

- Sistema nuevo en `global.css`: tokens, botones con hover que sube y press que
  comprime, links con subrayado que se dibuja, easing propio (`cubic-bezier(0.23, 1, 0.32, 1)`).
- Fuera: marquee de skills, aparición al hacer scroll en cada sección, orbes de fondo,
  texto con degradado animado, esquinas decorativas, spotlight que sigue al mouse.
- Hero en grilla asimétrica: titular serif grande, moneda abajo a la derecha, fila de
  datos en mono en lugar del marquee. Entra una sola vez al cargar.
- Proyectos antes que "Sobre mí"; cada proyecto sin caja: número serif, metadatos en
  mono, texto en 5 columnas y la pieza en 7.
- Copy reescrito con hechos concretos (servidor Linux propio, React Native) en vez de
  frases genéricas.

**Crítica:** pendiente.
