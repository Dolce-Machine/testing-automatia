/**
 * Registre du contenu.
 *
 * 👉 Pour ajouter un framework :
 *    1. Copie src/content/cypress.js en src/content/monframework.js et adapte-le
 *       (même structure : id, title, emoji, accent, tagline, comparison, sections…).
 *    2. Importe-le ici et ajoute-le au tableau `frameworks`.
 *    Le sommaire, les cartes d'accueil et le tableau comparatif se mettent à jour tout seuls.
 */
import home from './home.js';
import selenium from './selenium.js';
import robotframework from './robotframework.js';
import playwright from './playwright.js';
import cypress from './cypress.js';
import comparison from './comparison.js';
import choose from './choose.js';

export const frameworks = [selenium, robotframework, playwright, cypress];

export const chapters = [home, ...frameworks, comparison, choose];

/** Identifiant d'ancre d'une sous-section : "<chapitre>-<section>". */
export const sectionId = (chapter, section) => `${chapter.id}-${section.id}`;
