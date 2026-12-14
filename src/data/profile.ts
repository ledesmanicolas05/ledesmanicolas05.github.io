// ──────────────────────────────────────────────────────────────
//  Your personal info. Edit this file to update the whole site:
//  bio, skills, links and CV, in both languages. No layout code
//  needs to change.
// ──────────────────────────────────────────────────────────────

import photo from '../assets/profile/photo.webp';

export type Lang = 'es' | 'en';

export const profile = {
  name: 'Nicolás Ledesma',
  avatar: 'https://github.com/ledesmanicolas05.png?size=460',
  // Other side of the hero "coin": click the avatar to flip between both.
  photo,

  contact: {
    email: 'ledesmanicolas328@gmail.com',
    github: 'https://github.com/ledesmanicolas05',
    linkedin: 'https://www.linkedin.com/in/nicol%C3%A1s-ledesma-0aa40b248/',
    // Put your CV in /public (e.g. public/cv.pdf) and set '/cv.pdf'. Empty hides the button.
    cv: '',
  },

  // Each group is a card in the "Stack" section. `icon` is a simple-icons key
  // (https://simpleicons.org); leave it out for a plain text item.
  skills: [
    {
      group: { es: 'Frontend', en: 'Frontend' },
      items: [
        { name: 'HTML', icon: 'siHtml5' },
        { name: 'CSS', icon: 'siCss' },
        { name: 'JavaScript', icon: 'siJavascript' },
        { name: 'Astro', icon: 'siAstro' },
      ],
    },
    {
      group: { es: 'Backend y datos', en: 'Backend & data' },
      items: [
        { name: 'Python', icon: 'siPython' },
        { name: 'Flask', icon: 'siFlask' },
        { name: 'PostgreSQL', icon: 'siPostgresql' },
        { name: 'SQLAlchemy', icon: 'siSqlalchemy' },
      ],
    },
    {
      group: { es: 'Móvil', en: 'Mobile' },
      items: [
        { name: 'React Native', icon: 'siReact' },
        { name: 'Expo', icon: 'siExpo' },
        { name: 'Supabase', icon: 'siSupabase' },
      ],
    },
    {
      group: { es: 'Servidor', en: 'Server' },
      items: [
        { name: 'Linux', icon: 'siLinux' },
        { name: 'Caddy', icon: 'siCaddy' },
        { name: 'Git', icon: 'siGit' },
      ],
    },
  ],
  learning: [
    { name: 'TypeScript', icon: 'siTypescript' },
    { name: 'Jest', icon: 'siJest' },
  ],

  text: {
    es: {
      role: 'Estudiante y desarrollador web',
      availability: 'Buscando mi primer trabajo en desarrollo',
      description: 'Portfolio de Nicolás Ledesma: estudiante que hace apps web completas, de la idea al servidor.',
      // Words wrapped in *asterisks* get the accent.
      headline: 'Hago apps completas, *de la idea al servidor*.',
      intro:
        'Soy estudiante y programo por mi cuenta. Hice un ranking de League of Legends que corre en mi propio servidor Linux y una app de finanzas para parejas en React Native.',
      facts: [
        { k: 'En producción', v: 'rankingNuzlol' },
        { k: 'En desarrollo', v: 'Caiza, app móvil' },
        { k: 'Desde', v: 'Argentina' },
      ],
      projectsTitle: 'Dos apps, *una ya online*.',
      projectsNote:
        'Las dos nacieron de un problema de gente que conozco: mis amigos querían un ranking propio y yo quería ordenar los gastos en pareja.',
      aboutTitle: 'Aprendí a programar *publicando cosas*.',
      aboutLead:
        'Empecé con tutoriales, pero lo que más me enseñó fue poner proyectos en internet: un servidor que se cae, una consulta que tarda, un amigo que encuentra un bug. Con la IA trabajo como con un compañero: le doy contexto preciso, reviso lo que propone y me quedo solo con lo que entiendo.',
      aboutCols: [
        {
          title: 'Qué hago',
          text: 'Sitios y apps web con HTML, CSS y JavaScript. Cuando hace falta, backend en Python con Flask y una base de datos PostgreSQL.',
        },
        {
          title: 'Cómo trabajo',
          text: 'Publico temprano y corrijo con lo que pasa de verdad. Prefiero algo andando que mejora a algo perfecto que nadie ve.',
        },
        {
          title: 'Qué busco',
          text: 'Mi primer puesto en un equipo de desarrollo, para aprender de gente con más experiencia. También estoy mejorando mi inglés.',
        },
      ],
      stackTitle: 'Con qué *trabajo*.',
      stackNote: 'Mi base es la web. No me cierro a ningún lenguaje: cada proyecto es una excusa para aprender uno nuevo.',
      learningLabel: 'Aprendiendo',
      contactTitle: '¿Tenés un lugar *para mí*?',
      contactNote:
        'Busco mi primer puesto en un equipo de desarrollo. Si te interesa lo que hago, escribime: contesto en el día.',

      // "De la idea al servidor": rankingNuzlol told as a deploy, one stage per screen.
      deployKicker: 'Un proyecto, de punta a punta',
      deployTitle: 'Así llegó rankingNuzlol *de la idea al servidor*.',
      deploy: [
        {
          step: 'Idea',
          title: 'Mis amigos querían un ranking propio.',
          text: 'Jugamos League of Legends en grupo y queríamos competir con reglas nuestras: un Nuzlocke en Flex, el Reto-Q en SoloQ y una tienda de cosméticos pagada con puntos.',
          facts: [
            { k: 'Para', v: 'Un grupo de amigos' },
            { k: 'Desafíos', v: 'Nuzlocke · Reto-Q' },
            { k: 'Extra', v: 'Tienda con puntos' },
          ],
        },
        {
          step: 'Código',
          title: 'Python, Flask y PostgreSQL.',
          text: 'Un worker en segundo plano trae partidas y rangos desde la API de Riot. Flask y SQLAlchemy arman el ranking, la ruleta del Nuzlocke y el lobby del Reto-Q.',
          facts: [
            { k: 'Backend', v: 'Flask · SQLAlchemy' },
            { k: 'Datos', v: 'PostgreSQL' },
            { k: 'Fuente', v: 'API de Riot' },
            { k: 'Tests', v: 'pytest' },
          ],
        },
        {
          step: 'Servidor',
          title: 'Un servidor Linux que configuré yo.',
          text: 'Gunicorn sirve la app detrás de Caddy, que pone el HTTPS solo. El worker corre como un servicio aparte y systemd los levanta si se caen.',
          facts: [
            { k: 'Proxy', v: 'Caddy + HTTPS' },
            { k: 'App', v: 'Gunicorn · systemd' },
            { k: 'Worker', v: 'Servicio aparte' },
            { k: 'Base', v: 'En la nube' },
          ],
        },
        {
          step: 'En línea',
          title: 'Online, y mis amigos lo usan.',
          text: 'Cada bug que encuentran es un commit más. Eso me enseñó más que cualquier tutorial.',
          facts: [
            { k: 'Estado', v: 'En producción' },
            { k: 'Dirección', v: 'nuzlol.duckdns.org' },
          ],
        },
      ],
      // The line that gets crossed out above the "About" title.
      aboutOld: 'Aprendí a programar con tutoriales.',
      finale: 'Escribime',
      clock: 'En Argentina son las',
    },
    en: {
      role: 'Student and web developer',
      availability: 'Looking for my first developer job',
      description: 'Portfolio of Nicolás Ledesma: a student who builds complete web apps, from the idea to the server.',
      headline: 'I build complete apps, *from idea to server*.',
      intro:
        "I'm a student and I code on my own. I built a League of Legends ranking that runs on my own Linux server and a budgeting app for couples in React Native.",
      facts: [
        { k: 'Live', v: 'rankingNuzlol' },
        { k: 'In progress', v: 'Caiza, mobile app' },
        { k: 'Based in', v: 'Argentina' },
      ],
      projectsTitle: 'Two apps, *one already live*.',
      projectsNote:
        'Both started with a real problem: my friends wanted their own ranking, and I wanted a better way to split expenses as a couple.',
      aboutTitle: 'I learned to code *by shipping things*.',
      aboutLead:
        'I started with tutorials, but what taught me most was putting projects online: a server that goes down, a slow query, a friend who finds a bug. I treat AI like a teammate: I give it precise context, review what it suggests and keep only what I understand.',
      aboutCols: [
        {
          title: 'What I do',
          text: 'Websites and web apps with HTML, CSS and JavaScript. When needed, a Python backend with Flask and a PostgreSQL database.',
        },
        {
          title: 'How I work',
          text: 'I ship early and fix what real use shows me. I prefer something working that improves over something perfect nobody sees.',
        },
        {
          title: "What I'm after",
          text: 'My first role on a development team, to learn from people with more experience. I am also improving my English.',
        },
      ],
      stackTitle: 'What I *work with*.',
      stackNote: "The web is my base. I'm not tied to any language: every project is an excuse to learn a new one.",
      learningLabel: 'Learning',
      contactTitle: 'Got a spot *for me*?',
      contactNote:
        "I'm looking for my first role on a development team. If you like what I do, email me. I reply the same day.",

      deployKicker: 'One project, end to end',
      deployTitle: 'How rankingNuzlol went *from idea to server*.',
      deploy: [
        {
          step: 'Idea',
          title: 'My friends wanted their own ranking.',
          text: 'We play League of Legends as a group and wanted to compete by our own rules: a Nuzlocke in Flex, the Reto-Q in SoloQ and a cosmetics shop paid with points.',
          facts: [
            { k: 'For', v: 'A group of friends' },
            { k: 'Challenges', v: 'Nuzlocke · Reto-Q' },
            { k: 'Extra', v: 'Points shop' },
          ],
        },
        {
          step: 'Code',
          title: 'Python, Flask and PostgreSQL.',
          text: 'A background worker pulls matches and ranks from the Riot API. Flask and SQLAlchemy build the ranking, the Nuzlocke roulette and the Reto-Q lobby.',
          facts: [
            { k: 'Backend', v: 'Flask · SQLAlchemy' },
            { k: 'Data', v: 'PostgreSQL' },
            { k: 'Source', v: 'Riot API' },
            { k: 'Tests', v: 'pytest' },
          ],
        },
        {
          step: 'Server',
          title: 'A Linux server I set up myself.',
          text: 'Gunicorn serves the app behind Caddy, which handles HTTPS on its own. The worker runs as a separate service, and systemd brings both back if they crash.',
          facts: [
            { k: 'Proxy', v: 'Caddy + HTTPS' },
            { k: 'App', v: 'Gunicorn · systemd' },
            { k: 'Worker', v: 'Separate service' },
            { k: 'Database', v: 'In the cloud' },
          ],
        },
        {
          step: 'Live',
          title: 'Online, and my friends use it.',
          text: 'Every bug they find is one more commit. That taught me more than any tutorial.',
          facts: [
            { k: 'Status', v: 'Live' },
            { k: 'Address', v: 'nuzlol.duckdns.org' },
          ],
        },
      ],
      aboutOld: 'I learned to code from tutorials.',
      finale: "Let's talk",
      clock: "In Argentina it's",
    },
  },
};

/** Texts for one language. */
export const copy = (lang: Lang) => profile.text[lang];

/** Splits "a *b* c" into parts, marking the starred ones. */
export const accentParts = (s: string) =>
  s
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((t) => (t.startsWith('*') ? { text: t.slice(1, -1), accent: true } : { text: t, accent: false }));
