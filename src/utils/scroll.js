/** Vrai si l'utilisateur a demandé à réduire les animations. */
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Défilement doux mais rapide : la page est très longue (plusieurs dizaines de milliers de px),
 * et un smooth scroll natif sur cette distance prend ~3 s. Au-delà de 2 hauteurs d'écran,
 * on saute instantanément à 1 écran de la cible, puis on termine en douceur.
 */
function smoothScrollTo(targetY) {
  const distance = targetY - window.scrollY;
  const viewport = window.innerHeight;
  if (Math.abs(distance) > viewport * 2) {
    // 'instant' (et non 'auto') : 'auto' suivrait le scroll-behavior: smooth du CSS
    window.scrollTo({ top: targetY - Math.sign(distance) * viewport, behavior: 'instant' });
  }
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}

/**
 * Fait défiler jusqu'à l'élément #id.
 * Le décalage (header mobile) est géré en CSS via `scroll-margin-top`.
 */
export function scrollToId(id, { smooth = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!smooth || prefersReducedMotion()) {
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
  } else {
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const targetY = el.getBoundingClientRect().top + window.scrollY - margin;
    smoothScrollTo(Math.max(0, targetY));
  }
  history.replaceState(null, '', `#${id}`);
}

export function scrollToTop() {
  if (prefersReducedMotion()) window.scrollTo({ top: 0, behavior: 'instant' });
  else smoothScrollTo(0);
  history.replaceState(null, '', window.location.pathname + window.location.search);
}
