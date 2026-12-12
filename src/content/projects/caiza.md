---
title: Caiza
summary: >-
  App móvil para manejar la plata en pareja: sueldos, gastos diarios, mensuales
  y anuales, tarjetas con cuotas y metas compartidas. La acompaña Kaisa, una gata
  negra en pixel art que lee los números y les dice qué está de más y qué les falta.
type: mobile-app
device: phone
status: wip
year: 2026
order: 2
featured: true
cover: ../../assets/projects/caiza/home.jpg
coverAlt: Pantalla de inicio de Caiza con el disponible del mes y el diagnóstico de Kaisa
gallery:
  - src: ../../assets/projects/caiza/cards.jpg
    alt: Pantalla de tarjetas con el límite ocupado y disponible de cada una
    altEn: Cards screen with the used and available limit of each card
  - src: ../../assets/projects/caiza/movements.jpg
    alt: Lista de movimientos con filtros por persona, medio de pago y categoría
    altEn: Transaction list with filters by person, payment method and category
tech: [React Native, Expo, TypeScript, Expo Router, Supabase, PostgreSQL, Jest, EAS]
highlights:
  - Reparte los gastos en proporción al sueldo de cada uno.
  - Calcula en tiempo real el límite ocupado de cada tarjeta según cuotas, cierre y vencimiento.
  - Kaisa detecta gastos hormiga, tarjetas al límite y ahorro bajo, con un chat de consejos.
  - Sincroniza la pareja con Supabase y seguridad por filas, con actualizaciones remotas vía EAS.
links:
  repo: https://github.com/ledesmanicolas05/caiza
en:
  summary: >-
    A mobile app for couples to manage money together: salaries, daily, monthly
    and yearly expenses, credit cards with instalments and shared goals. It comes
    with Kaisa, a pixel-art black cat that reads the numbers and tells them what
    is too much and what is missing.
  coverAlt: Caiza's home screen with the month's available money and Kaisa's check-up
  highlights:
    - Splits expenses in proportion to each partner's salary.
    - Works out each card's used limit in real time from instalments, closing and due dates.
    - Kaisa spots small leaks, maxed-out cards and low savings, with an advice chat.
    - Syncs the couple through Supabase with row-level security, and ships updates over the air with EAS.
accent: '#7fd6c8'
---
