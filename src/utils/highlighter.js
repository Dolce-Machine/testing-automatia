// Version « légère » de react-syntax-highlighter : on n'embarque que les langages utilisés.
import { PrismLight } from 'react-syntax-highlighter';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import powershell from 'react-syntax-highlighter/dist/esm/languages/prism/powershell';
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml';
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup';
import properties from 'react-syntax-highlighter/dist/esm/languages/prism/properties';
import robotframework from 'react-syntax-highlighter/dist/esm/languages/prism/robotframework';

PrismLight.registerLanguage('bash', bash);
PrismLight.registerLanguage('powershell', powershell);
PrismLight.registerLanguage('java', java);
PrismLight.registerLanguage('python', python);
PrismLight.registerLanguage('javascript', javascript);
PrismLight.registerLanguage('typescript', typescript);
PrismLight.registerLanguage('json', json);
PrismLight.registerLanguage('yaml', yaml);
PrismLight.registerLanguage('xml', markup);
PrismLight.registerLanguage('properties', properties);
PrismLight.registerLanguage('robotframework', robotframework);

/** Libellés affichés dans l'en-tête des blocs de code. */
export const LANGUAGE_LABELS = {
  bash: 'Terminal',
  powershell: 'PowerShell',
  java: 'Java',
  python: 'Python',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  json: 'JSON',
  yaml: 'YAML',
  xml: 'XML',
  properties: 'Config',
  robotframework: 'Robot Framework',
  text: 'Texte',
};

export default PrismLight;
