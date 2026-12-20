import { sectionId } from '../../content/index.js';
import BlockRenderer from '../BlockRenderer/BlockRenderer.jsx';
import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './Chapter.module.css';

/**
 * Un chapitre = un en-tête (ancre = id du chapitre) + des sous-sections (ancre = chapitre-section).
 * La couleur d'accent du framework est transmise à tout le chapitre via --accent.
 */
export default function Chapter({ chapter }) {
  const { navigate } = useApp();
  const isHome = Boolean(chapter.hero);
  const TitleTag = isHome ? 'h1' : 'h2';

  return (
    <section
      className={`${styles.chapter} ${isHome ? styles.home : ''}`}
      style={chapter.accent ? { '--accent': chapter.accent } : undefined}
      aria-labelledby={`${chapter.id}-titre`}
    >
      <header id={chapter.id} className={styles.header}>
        {chapter.kicker && <p className={styles.kicker}>{chapter.kicker}</p>}
        <TitleTag id={`${chapter.id}-titre`} className={styles.title}>
          <span className={styles.emoji} aria-hidden="true">
            {chapter.emoji}
          </span>
          <span className={isHome ? styles.gradientText : undefined}>{chapter.title}</span>
        </TitleTag>
        {chapter.tagline && <p className={styles.tagline}>{inline(chapter.tagline, navigate)}</p>}
        {chapter.intro && <p className={styles.intro}>{inline(chapter.intro, navigate)}</p>}
      </header>

      {chapter.sections.map((section) => (
        <section key={section.id} id={sectionId(chapter, section)} className={styles.section}>
          <h3 className={styles.sectionTitle}>{section.title}</h3>
          <BlockRenderer blocks={section.blocks} />
        </section>
      ))}
    </section>
  );
}
