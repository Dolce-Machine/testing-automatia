import { useEffect, useMemo, useRef, useState } from 'react';
// Import direct des 2 thèmes utilisés (l'index en embarquerait une quarantaine)
import oneDark from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark';
import oneLight from 'react-syntax-highlighter/dist/esm/styles/prism/one-light';
import SyntaxHighlighter, { LANGUAGE_LABELS } from '../../utils/highlighter.js';
import { useApp } from '../../context/AppContext.js';
import styles from './CodeBlock.module.css';

/** Retire le saut de ligne initial et les espaces de fin (les snippets sont écrits en template literals). */
const clean = (code) => code.replace(/^\s*\n/, '').replace(/\s+$/, '');

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Repli pour les contextes non sécurisés (http://) ou les vieux navigateurs
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export default function CodeBlock({ lang = 'text', code, title }) {
  const { theme } = useApp();
  const [status, setStatus] = useState('idle'); // idle | copied | error
  const timer = useRef(null);
  const source = useMemo(() => clean(code), [code]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyToClipboard(source);
    setStatus(ok ? 'copied' : 'error');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 1800);
  };

  return (
    <figure className={styles.block}>
      <figcaption className={styles.header}>
        <span className={styles.lang}>{LANGUAGE_LABELS[lang] ?? lang}</span>
        {title && <span className={styles.title}>{title}</span>}
        <button
          type="button"
          className={`${styles.copy} ${status === 'copied' ? styles.copied : ''}`}
          onClick={onCopy}
          aria-label="Copier le code"
        >
          {status === 'copied' ? 'Copié ✓' : status === 'error' ? 'Échec 😕' : 'Copier'}
        </button>
        <span className={styles.srOnly} aria-live="polite">
          {status === 'copied' ? 'Code copié dans le presse-papiers' : ''}
        </span>
      </figcaption>
      <SyntaxHighlighter
        language={lang}
        style={theme === 'dark' ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          padding: '1rem 1.15rem',
          background: 'transparent',
          fontSize: '0.86rem',
          lineHeight: 1.6,
          borderRadius: 0,
        }}
        codeTagProps={{ style: { fontFamily: 'var(--font-mono)' } }}
      >
        {source}
      </SyntaxHighlighter>
    </figure>
  );
}
