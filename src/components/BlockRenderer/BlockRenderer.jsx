import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import CodeBlock from '../CodeBlock/CodeBlock.jsx';
import Tabs from '../Tabs/Tabs.jsx';
import Callout from '../Callout/Callout.jsx';
import ProsCons from '../ProsCons/ProsCons.jsx';
import DataTable from '../ComparisonTable/DataTable.jsx';
import ComparisonTable from '../ComparisonTable/ComparisonTable.jsx';
import FrameworkCards from '../FrameworkCards/FrameworkCards.jsx';
import Pyramid from '../Pyramid/Pyramid.jsx';
import DecisionGuide from '../DecisionGuide/DecisionGuide.jsx';
import Profiles from '../DecisionGuide/Profiles.jsx';
import styles from './BlockRenderer.module.css';

/**
 * Transforme les blocs des fichiers de contenu en composants.
 * Types disponibles : p, h, list, code, tabs, callout, table, proscons,
 * comparison, cards, pyramid, decision, profiles.
 */
export default function BlockRenderer({ blocks = [] }) {
  return blocks.map((block, i) => <Block key={i} block={block} />);
}

function Block({ block }) {
  const { navigate } = useApp();
  const txt = (t) => inline(t, navigate);

  switch (block.type) {
    case 'p':
      return <p>{txt(block.text)}</p>;

    case 'h':
      return <h4 className={styles.h4}>{txt(block.text)}</h4>;

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className={styles.list}>
          {block.items.map((item, i) => (
            <li key={i}>{txt(item)}</li>
          ))}
        </Tag>
      );
    }

    case 'code':
      return <CodeBlock lang={block.lang} code={block.code} title={block.title} />;

    case 'tabs':
      return <Tabs tabs={block.tabs} render={(blocks) => <BlockRenderer blocks={blocks} />} />;

    case 'callout':
      return (
        <Callout variant={block.variant} title={block.title}>
          {block.blocks ? <BlockRenderer blocks={block.blocks} /> : <p>{txt(block.text)}</p>}
        </Callout>
      );

    case 'table':
      return <DataTable head={block.head} rows={block.rows} caption={block.caption} />;

    case 'proscons':
      return <ProsCons pros={block.pros} cons={block.cons} />;

    case 'comparison':
      return <ComparisonTable criteria={block.criteria} />;

    case 'cards':
      return <FrameworkCards />;

    case 'pyramid':
      return <Pyramid levels={block.levels} />;

    case 'decision':
      return <DecisionGuide tree={block.tree} />;

    case 'profiles':
      return <Profiles items={block.items} />;

    default:
      if (import.meta.env.DEV) console.warn('Type de bloc inconnu :', block.type);
      return null;
  }
}
