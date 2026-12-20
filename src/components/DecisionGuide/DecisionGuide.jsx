import { useState } from 'react';
import { frameworks } from '../../content/index.js';
import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './DecisionGuide.module.css';

/**
 * Guide de décision interactif.
 * tree = { start, nodes: { id: { question, help?, options: [{ label, next } | { label, result }] } },
 *          results: { id: { framework, title, text } } }
 */
export default function DecisionGuide({ tree }) {
  const { navigate } = useApp();
  const [path, setPath] = useState([]); // [{ question, answer }]
  const [nodeId, setNodeId] = useState(tree.start);
  const [resultId, setResultId] = useState(null);

  const node = tree.nodes[nodeId];
  const result = resultId ? tree.results[resultId] : null;
  const fw = result ? frameworks.find((f) => f.id === result.framework) : null;

  const choose = (option) => {
    setPath((p) => [...p, { question: node.question, answer: option.label }]);
    if (option.result) setResultId(option.result);
    else setNodeId(option.next);
  };

  const restart = () => {
    setPath([]);
    setNodeId(tree.start);
    setResultId(null);
  };

  return (
    <div className={styles.guide}>
      {path.length > 0 && (
        <ol className={styles.path}>
          {path.map((step, i) => (
            <li key={i}>
              <span className={styles.q}>{step.question}</span>
              <span className={styles.a}>→ {step.answer}</span>
            </li>
          ))}
        </ol>
      )}

      <div aria-live="polite">
        {!result ? (
          <div className={styles.card}>
            <p className={styles.step}>Question {path.length + 1}</p>
            <p className={styles.question}>{node.question}</p>
            {node.help && <p className={styles.help}>{inline(node.help, navigate)}</p>}
            <div className={styles.options}>
              {node.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className={styles.option}
                  onClick={() => choose(opt)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`${styles.card} ${styles.result}`}
            style={fw ? { '--accent': fw.accent } : undefined}
          >
            <p className={styles.step}>Notre recommandation</p>
            <p className={styles.resultTitle}>
              <span aria-hidden="true">{fw?.emoji}</span> {result.title}
            </p>
            <p>{inline(result.text, navigate)}</p>
            {fw && (
              <a
                href={`#${fw.id}`}
                className={styles.cta}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(fw.id);
                }}
              >
                Aller au chapitre {fw.title} →
              </a>
            )}
          </div>
        )}
      </div>

      {path.length > 0 && (
        <button type="button" className={styles.restart} onClick={restart}>
          ↺ Recommencer
        </button>
      )}
    </div>
  );
}
