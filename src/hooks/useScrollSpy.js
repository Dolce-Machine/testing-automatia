import { useEffect, useState } from 'react';

/**
 * Scroll spy basé sur IntersectionObserver.
 *
 * On observe une « bande » en haut de l'écran (de 80px sous le bord haut jusqu'à 35 % de la hauteur).
 * Parmi les éléments qui touchent cette bande, le premier dans l'ordre du document est l'élément actif.
 * Si plus rien ne touche la bande (zone vide), on garde le dernier élément actif.
 *
 * @param {string[]} ids  identifiants des éléments, dans l'ordre du document
 * @returns {string} l'id actif
 */
export function useScrollSpy(ids, rootMargin = '-80px 0px -65% 0px') {
  const [activeId, setActiveId] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const visible = new Map();
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const first = ids.find((id) => visible.get(id));
        if (first) setActiveId(first);
      },
      { rootMargin, threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));

    // Tout en bas de page, la dernière section peut ne jamais atteindre la bande :
    // on force alors la dernière entrée.
    const onScroll = () => {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (bottom) setActiveId(ids[ids.length - 1]);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, rootMargin]);

  return activeId;
}
