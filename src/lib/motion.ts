/**
 * Page motion: scroll reveal, cursor spotlight, hero tilt, header state and scroll progress.
 * Runs on every `astro:page-load` (first load and each view-transition navigation).
 */

let revealObserver: IntersectionObserver | null = null;
let scrollBound = false;

function reveal(): void {
  revealObserver?.disconnect();
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        revealObserver?.unobserve(el);
        // Once revealed, drop the reveal transition so hover effects get their own timing back.
        const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
        window.setTimeout(() => el.removeAttribute('data-reveal'), delay + 1000);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => revealObserver!.observe(el));
}

/** Children of `[data-stagger]` get increasing reveal delays. */
function stagger(): void {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const step = Number(group.dataset.stagger) || 80;
    Array.from(group.children).forEach((child, i) => {
      (child as HTMLElement).style.setProperty('--d', `${i * step}ms`);
    });
  });
}

function onScroll(): void {
  const y = window.scrollY;
  const header = document.getElementById('header');
  header?.toggleAttribute('data-scrolled', y > 12);

  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scroll-progress')?.style.setProperty('--p', String(max > 0 ? y / max : 0));

  const tilt = document.querySelector<HTMLElement>('[data-tilt]');
  if (tilt) {
    const rect = tilt.getBoundingClientRect();
    const start = window.innerHeight;
    const k = Math.min(1, Math.max(0, (start - rect.top) / (start * 0.7)));
    tilt.style.setProperty('--tilt', `${(14 * (1 - k)).toFixed(2)}deg`);
    tilt.style.setProperty('--tilt-scale', (0.94 + 0.06 * k).toFixed(3));
  }
}

function bindScroll(): void {
  if (scrollBound) return;
  scrollBound = true;
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    },
    { passive: true },
  );
  window.addEventListener('resize', onScroll, { passive: true });

  // Cursor spotlight on cards.
  document.addEventListener(
    'pointermove',
    (e) => {
      const el = (e.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

export function initMotion(): void {
  stagger();
  reveal();
  bindScroll();
  onScroll();
}
