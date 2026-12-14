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

## Ronda 2 — Dirección "21st.dev" (pedido del usuario)

El usuario descartó la bitácora sobria y pidió algo como 21st.dev: fondo que se mueve, animaciones impecables, ES/EN y modo día/noche.

- **Fondo:** `Silk.astro`, shader WebGL de cintas de seda en el color de acento. Media resolución, DPR máx. 1.5, se pausa fuera de pantalla o con la pestaña oculta, cuadro fijo con reduced motion, glow CSS si no hay WebGL. Lee los colores del tema y se redibuja al cambiarlo.
- **Tema:** tokens `[data-theme=dark|light]` (zinc + azul eléctrico #3b63ff / #1f4bff). Script inline antes del primer pintado (localStorage → prefers-color-scheme). El toggle revela el tema nuevo con un círculo desde el botón (View Transitions), con fallback directo.
- **Idioma:** i18n de Astro (`/` es, `/en/` en), textos en `profile.ts` e `i18n.ts`, campos `en` / `altEn` en el contenido, hreflang alternates.
- **Tipografía:** Inter Variable 700 con tracking −0.045/−0.05em; JetBrains Mono para datos. Títulos de dos tonos (segunda mitad atenuada).
- **Composición:** hero centrado (moneda + chips conservados), proyectos como paneles redondeados con glow que sigue el puntero, Sobre mí en tres tarjetas, Stack como bento con logos reales (simple-icons, colores de marca con ajuste por contraste), contacto en panel grande con luz de acento.
- **Verificado:** 1440×900 y 375×812, oscuro y claro, ES y EN; sin errores de consola; scrollWidth 375 en móvil.

Crítica: pendiente de la opinión del usuario sobre la dirección.

## Ronda 3 — Pulido (usuario aprobó la dirección 21st.dev)

Crítico (Agente 3, navegador real, 1440 y 375, claro/oscuro, ES/EN): 7 / 7 / 8 / 6. Correcciones aplicadas:

- Navegación en celular: segunda fila de secciones con scroll lateral; el botón de contacto queda visible hasta 360px.
- Hero entra justo en 900px (antes 955); la frase atenuada va siempre en su propia línea, así el cambio de color nunca cae a mitad de renglón; títulos en peso 800.
- Barra del navegador simulado: `displayUrl` en vez del host con IP.
- Panel de capturas centrado en la tarjeta (sin hueco muerto); fantasmas del swap con bordes redondeados; sombras por tema (`--shadow-float`, `--shadow-lift`).
- Seda del modo día más presente; tarjeta "Aprendiendo" visible; se quitó la ficha "In" sin ícono.
- Textos en inglés reescritos para que no suenen traducidos; dato "Base" (repetía el stack) → "Desde: Argentina"; la línea de relleno "Próximo proyecto" → "Ahora mismo: aprendiendo TypeScript con Caiza".
- Secciones con menos aire (`clamp(72px, 9vw, 128px)`), `text-wrap: pretty` en párrafos.
- Celular: dos teléfonos grandes en Caiza en vez de tres chiquitos.
- No aplicado a propósito: aparición al hacer scroll en tarjetas (la guía de diseño la desaconseja; el movimiento queda en hover, hero y swap).

## Ronda 4 — Dirección "Deploy en vivo" + cartel (elegida por el usuario)

Investigación: 89 landings de profitizebuild.com/landing-pages (concepto + stack) y videos de 22, fotograma a fotograma. Patrones tomados: página que se arma sola (Kairo), horas/etapas gigantes con color por etapa (Shari), corrección en rojo con el scroll (Cláusula), nombre gigante y cierre con la marca a todo el ancho (Traço, Lusco, Luneta). Casi todas usan GSAP + Lenis.

- **Sistema:** papel `#eeeae2` / tinta `#141312`, un rojo señal `#d8341a`; modo día/noche conservado (papel ↔ tinta). Archivo Variable (eje de ancho: 62 % para carteles, 88 % para títulos) + JetBrains Mono. Fuera Inter, el azul eléctrico y el shader de seda.
- **Inicio:** nombre en una línea ajustado al ancho exacto (dos en celular), moneda entre las palabras, hora de Argentina en vivo. Al cargar, marcos punteados con sus medidas y dos cursores arman la página (GSAP); con movimiento reducido no corre.
- **Deploy (nuevo):** rankingNuzlol en cuatro etapas — Idea, Código, Servidor, En línea — fijas en escritorio, cada una con su color y número gigante; en Servidor, extracto real del Caddyfile, gunicorn.conf.py y systemd. Apiladas en celular.
- **Proyectos:** título en cartel ajustado al largo del nombre, destacados numerados, tecnologías en línea, visor de capturas con teclado.
- **Sobre mí:** el título es un diff — la frase vieja se tacha y la nueva se escribe con cursor.
- **Stack:** tabla tecnología × proyecto (rankingNuzlol, Caiza, este sitio), generada desde los `.md`.
- **Contacto:** fondo tinta fijo, email grande con copiar, "ESCRIBIME" a todo el ancho con las letras subiendo.
- **Verificado:** 1440×900, 768 y 375×812; ES y EN; día y noche; movimiento reducido; visor, moneda, copiar y tema; sin errores de consola ni desborde horizontal.
