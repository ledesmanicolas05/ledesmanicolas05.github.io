// Site-wide motion: smooth scroll, the sticky-nav state and reveal-on-scroll.
// Everything here is skipped when the visitor prefers reduced motion
// (the inline script in Layout.astro only adds html.motion otherwise).
import Lenis from 'lenis';

const root = document.documentElement;
const moving = root.classList.contains('motion');

let lenis: Lenis | undefined;
if (moving) {
  lenis = new Lenis({ autoRaf: true, anchors: { offset: -64 }, allowNestedScroll: true, stopInertiaOnNavigate: true });
}

// html.is-scrolled: the nav stops being part of the hero and becomes a bar.
const onScroll = () => root.classList.toggle('is-scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// [data-reveal] rises in, [data-wipe] wipes up — once, when a fifth of it is on screen.
if (moving) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
  );
  document.querySelectorAll('[data-reveal], [data-wipe]').forEach((el) => io.observe(el));
}

export { lenis };

// [data-clock]: the time in Argentina, kept current.
const clocks = document.querySelectorAll<HTMLTimeElement>('[data-clock]');
if (clocks.length) {
  const fmt = new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 15_000);
}
