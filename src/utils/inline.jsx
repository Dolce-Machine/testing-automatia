import { Fragment } from 'react';

/**
 * Mini-syntaxe pour le texte des fichiers de contenu (pas de HTML brut = pas de risque XSS) :
 *   `code`         → <code>
 *   **gras**       → <strong>
 *   [texte](url)   → <a> (lien externe : nouvel onglet ; lien "#ancre" : défilement interne)
 */
// Le gras peut contenir du code (et donc une étoile isolée, comme dans `cy.*`).
const TOKEN = /(`[^`]+`|\*\*(?:[^*]|\*(?!\*))+?\*\*|\[[^\]]+\]\([^)\s]+\))/g;

export function inline(text, onAnchor) {
  if (!text) return null;
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i}>{inline(part.slice(2, -2), onAnchor)}</strong>;
    }
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('#')) {
        return (
          <a
            key={i}
            href={href}
            onClick={(e) => {
              if (onAnchor) {
                e.preventDefault();
                onAnchor(href.slice(1));
              }
            }}
          >
            {label}
          </a>
        );
      }
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
