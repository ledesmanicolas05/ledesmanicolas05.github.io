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
    // Words wrapped in *asterisks* get the accent color.
    headline: 'Convierto *ideas* en productos reales con código e *IA*.',
    intro:
      'Soy estudiante y desarrollo sitios web por mi cuenta. Me gusta pensar ideas, diseñarlas y llevarlas a producción, usando la inteligencia artificial como una herramienta más del equipo.',
  },

  about: {
    title: 'Estudiante. Creador. Curioso.',
    lead:
      'Aprendo construyendo. En vez de quedarme en la teoría, agarro una idea y la llevo hasta algo que la gente pueda abrir y usar. La IA es parte de mi forma de trabajar: sé darle buenas instrucciones, revisar lo que propone y convertirlo en código que funciona.',
    columns: [
      {
        title: 'Qué hago',
        text: 'Sitios y aplicaciones web con HTML, CSS y JavaScript, y cuando hace falta, backend con Python y bases de datos.',
      },
      {
        title: 'Cómo trabajo',
        text: 'Diseño de prompts, desarrollo asistido por IA y mucha prueba y error. Me importa que lo que hago se vea bien y ande en producción.',
      },
      {
        title: 'Qué sigue',
        text: 'Sumar experiencia en un equipo real, aprender más lenguajes y frameworks, y mejorar mi inglés.',
      },
    ],
  },

  // Each group is a row in the "Stack" section.
  skills: [
    { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Diseño responsive'] },
    { group: 'Backend y datos', items: ['Python', 'Flask', 'PostgreSQL', 'APIs REST'] },
    { group: 'IA', items: ['Prompt engineering', 'Desarrollo asistido por IA', 'Automatización'] },
    { group: 'Herramientas', items: ['Git y GitHub', 'Linux', 'Deploy en la nube'] },
  ],
  learning: ['TypeScript', 'Frameworks modernos', 'Inglés'],

  contact: {
    email: 'ledesmanicolas328@gmail.com',
    github: 'https://github.com/ledesmanicolas05',
    linkedin: 'https://www.linkedin.com/in/nicol%C3%A1s-ledesma-0aa40b248/',
    // Put your CV in /public (e.g. public/cv.pdf) and set '/cv.pdf'. Empty hides the button.
    cv: '',
  },
};
