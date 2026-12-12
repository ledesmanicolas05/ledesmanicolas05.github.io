// ──────────────────────────────────────────────────────────────
//  Your personal info. Edit this file to update the whole site:
//  bio, skills, links and CV. No layout code needs to change.
// ──────────────────────────────────────────────────────────────

import photo from '../assets/profile/photo.webp';

export const profile = {
  name: 'Nicolás Ledesma',
  role: 'Estudiante y desarrollador web',
  // Leave empty to hide it. Example: 'Buenos Aires, Argentina'
  location: '',
  availability: 'Buscando mi primer trabajo en desarrollo',
  avatar: 'https://github.com/ledesmanicolas05.png?size=460',
  // Other side of the hero "coin": click the avatar to flip between both.
  photo,

  hero: {
    // Words wrapped in *asterisks* are set in italic.
    headline: 'Hago apps completas, desde *la idea* hasta *el servidor*.',
    intro:
      'Soy estudiante y programo por mi cuenta. Hice un ranking de League of Legends que corre en mi propio servidor Linux y una app de finanzas para parejas en React Native.',
    // Short facts shown under the hero, set in mono.
    facts: [
      { k: 'En producción', v: 'rankingNuzlol' },
      { k: 'En desarrollo', v: 'Caiza, app móvil' },
      { k: 'Base', v: 'HTML, CSS, JS, Python' },
    ],
  },

  about: {
    title: 'Aprendí a programar *publicando cosas*.',
    lead:
      'Empecé con tutoriales, pero lo que más me enseñó fue poner proyectos en internet: un servidor que se cae, una consulta que tarda, un amigo que encuentra un bug. Con la IA trabajo como con un compañero: le doy contexto preciso, reviso lo que propone y me quedo solo con lo que entiendo.',
    columns: [
      {
        title: 'Qué hago',
        text: 'Sitios y apps web con HTML, CSS y JavaScript. Cuando hace falta, backend en Python con Flask y una base de datos PostgreSQL.',
      },
      {
        title: 'Cómo trabajo',
        text: 'Publico temprano y corrijo con lo que pasa de verdad. Prefiero algo andando que mejora a algo perfecto que nadie ve. Me importa que se vea bien y que no se caiga.',
      },
      {
        title: 'Qué busco',
        text: 'Mi primer puesto en un equipo de desarrollo, para aprender de gente con más experiencia. También estoy mejorando mi inglés.',
      },
    ],
  },

  // Each group is a row in the "Stack" section.
  skills: [
    { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Astro'] },
    { group: 'Backend y datos', items: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy'] },
    { group: 'Móvil', items: ['React Native', 'Expo', 'Supabase'] },
    { group: 'Servidor', items: ['Linux', 'Caddy', 'Git y GitHub'] },
  ],
  learning: ['TypeScript', 'Tests con Jest', 'Inglés'],

  contact: {
    email: 'ledesmanicolas328@gmail.com',
    github: 'https://github.com/ledesmanicolas05',
    linkedin: 'https://www.linkedin.com/in/nicol%C3%A1s-ledesma-0aa40b248/',
    // Put your CV in /public (e.g. public/cv.pdf) and set '/cv.pdf'. Empty hides the button.
    cv: '',
  },
};
