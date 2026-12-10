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
  - src: ../../assets/projects/caiza/movements.jpg
    alt: Lista de movimientos con filtros por persona, medio de pago y categoría
tech: [React Native, Expo, TypeScript, Expo Router, Supabase, PostgreSQL, Jest, EAS]
highlights:
  - Reparte los gastos en proporción al sueldo de cada uno.
  - Calcula en tiempo real el límite ocupado de cada tarjeta según cuotas, cierre y vencimiento.
  - Kaisa detecta gastos hormiga, tarjetas al límite y ahorro bajo, con un chat de consejos.
  - Sincroniza la pareja con Supabase y seguridad por filas, con actualizaciones remotas vía EAS.
links:
  repo: https://github.com/ledesmanicolas05/caiza
accent: '#7fd6c8'
---
