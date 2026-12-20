/* Chapitre Robot Framework : Robot Framework 7.x + SeleniumLibrary
 * ⚠️ Dans les template literals ci-dessous, les variables Robot s'écrivent \${...}
 *    (le backslash empêche JavaScript d'interpréter ${...}).
 */

const robotframework = {
  id: 'robot-framework',
  title: 'Robot Framework',
  emoji: '🤖',
  accent: '#00B0D8',
  kicker: 'Framework n°2',
  tagline: 'Des tests qui se lisent comme une recette de cuisine.',
  cardMeta: 'Mots-clés · Python · SeleniumLibrary / Browser',
  intro:
    "Robot Framework est un framework **keyword-driven** (piloté par mots-clés), en Python, créé chez Nokia puis rendu open source en 2008. On y écrit des tests en tableaux de mots-clés presque en langage naturel.",

  comparison: {
    langages: 'Syntaxe à mots-clés (fichiers `.robot`), extensions en Python',
    navigateurs: 'Ceux de la bibliothèque choisie : SeleniumLibrary (= Selenium) ou Browser (= Playwright)',
    vitesse: '🟡 Moyenne avec SeleniumLibrary, 🟢 bonne avec Browser',
    apprentissage: '🟢 Facile pour démarrer, la syntaxe des variables demande de la rigueur',
    attentes: '❌ Non avec SeleniumLibrary (`Wait Until…`), ✅ oui avec Browser',
    parallele: 'Via **Pabot** (outil complémentaire)',
    onglets: '✅ Oui (selon la bibliothèque)',
    api: '✅ Via RequestsLibrary (et des centaines de bibliothèques : SSH, BDD, fichiers…)',
    outillage: 'Rapports `log.html` / `report.html` très détaillés, extension VS Code (RobotCode)',
    licence: 'Apache 2.0, gratuit',
    ideal: 'Équipes QA peu ou pas développeuses, tests de bout en bout multi-techno (web + API + BDD), tests d\'acceptation lisibles par le métier',
  },

  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cest-quoi',
      title: "C'est quoi ?",
      blocks: [
        {
          type: 'p',
          text: "Robot Framework est un **framework de test générique** : tu écris tes tests avec des **mots-clés** lisibles (`Open Browser`, `Input Text`, `Click Button`), fournis par des bibliothèques. C'est comme des **briques LEGO** : les bibliothèques fournissent les briques, toi tu assembles. Pour le web, la brique la plus répandue est **SeleniumLibrary** (Selenium sous le capot).",
        },
        {
          type: 'callout',
          variant: 'tip',
          title: "L'autre bibliothèque web : Browser",
          text: "**Browser Library** (`robotframework-browser`) pilote les navigateurs avec Playwright : attentes automatiques, plus rapide, mais elle nécessite Node.js. Ce chapitre utilise SeleniumLibrary, le choix le plus courant chez les débutants. La syntaxe des **variables** est identique dans les deux cas.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'installation',
      title: 'Installation',
      blocks: [
        {
          type: 'p',
          text: 'Prérequis : **Python 3.8+** (3.10 ou plus récent conseillé) et un navigateur. Robot Framework et SeleniumLibrary s\'installent avec pip.',
        },
        {
          type: 'code',
          lang: 'bash',
          code: `
# 1. Environnement virtuel (recommandé)
python -m venv .venv
#    Windows (PowerShell) :
.venv\\Scripts\\Activate.ps1
#    macOS / Linux :
source .venv/bin/activate

# 2. Robot Framework + la bibliothèque web
python -m pip install robotframework robotframework-seleniumlibrary

# 3. Vérifie
robot --version
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "SeleniumLibrary utilise Selenium 4 : **Selenium Manager** télécharge le driver du navigateur tout seul. Pour écrire confortablement, installe l'extension **RobotCode** dans VS Code (coloration, autocomplétion, debug).",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'premier-test',
      title: 'Premier test',
      blocks: [
        {
          type: 'p',
          text: "Un fichier `.robot` est découpé en **sections** qui commencent par `***`. Les cellules sont séparées par **au moins deux espaces** (on en met souvent quatre pour la lisibilité).",
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'connexion.robot',
          code: `
*** Settings ***
Documentation     Mon premier test : connexion sur Sauce Demo.
Library           SeleniumLibrary             # importe les mots-clés web (Open Browser, Input Text…)
Test Teardown     Close Browser               # ferme le navigateur après CHAQUE test, même en échec

*** Variables ***
\${URL}            https://www.saucedemo.com   # une variable scalaire, utilisable dans tout le fichier
\${NAVIGATEUR}     chrome

*** Test Cases ***
Connexion Réussie Avec Un Utilisateur Standard
    Open Browser                     \${URL}    \${NAVIGATEUR}      # ouvre Chrome sur Sauce Demo
    Input Text                       id:user-name    standard_user  # tape l'identifiant
    Input Password                   id:password     secret_sauce   # tape le mot de passe (masqué dans le log)
    Click Button                     id:login-button                # clique sur "Login"
    Wait Until Element Is Visible    css:[data-test="title"]        # attend le titre (5 s par défaut)
    Element Text Should Be           css:[data-test="title"]    Products   # vérifie le texte
    Location Should Contain          /inventory.html                # vérifie l'adresse de la page
`,
        },
        { type: 'p', text: 'Lance-le :' },
        {
          type: 'code',
          lang: 'bash',
          code: `
robot connexion.robot

# Robot génère 3 fichiers dans le dossier courant :
#   output.xml   → les résultats bruts
#   log.html     → le détail de chaque mot-clé (ouvre-le dans ton navigateur !)
#   report.html  → le résumé
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: '`Test Teardown` s\'exécute **même si le test échoue**. C\'est l\'endroit idéal pour fermer le navigateur.',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'variables',
      title: 'Les variables',
      blocks: [
        {
          type: 'p',
          text: "C'est **la** partie de Robot Framework où tout le monde trébuche au début. Une variable Robot a un **préfixe** (`$`, `@`, `&`, `%`) qui dit **comment l'utiliser**, et une **portée** qui dit **où elle est visible**.",
        },

        /* 1. Les 4 types */
        { type: 'h', text: '1. Les 4 syntaxes : ${scalaire}, @{liste}, &{dictionnaire}, %{ENV}' },
        {
          type: 'table',
          head: ['Syntaxe', 'Nom', 'Contenu', 'Exemple'],
          rows: [
            ['`${NOM}`', 'Scalaire', 'Une valeur (texte, nombre, objet…)', '`${URL}`'],
            ['`@{NOM}`', 'Liste', 'Plusieurs valeurs ordonnées', '`@{FRUITS}`'],
            ['`&{NOM}`', 'Dictionnaire', 'Des paires clé=valeur', '`&{COMPTE}`'],
            ['`%{NOM}`', "Variable d'environnement", 'Une valeur du système (toujours du texte)', '`%{HOME}`'],
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'types.robot',
          code: `
*** Variables ***
\${UTILISATEUR}     standard_user                    # scalaire : une chaîne
\${TIMEOUT}         10s
\${NB_PRODUITS}     \${6}                             # \${6} = le vrai ENTIER 6, pas le texte "6"
@{FRUITS}          pomme    banane    cerise        # liste de 3 éléments
&{COMPTE}          user=standard_user    password=secret_sauce    # dictionnaire

*** Test Cases ***
Afficher Les Variables
    Log    \${UTILISATEUR}                    # standard_user
    Log    \${FRUITS}                         # ['pomme', 'banane', 'cerise'] (la liste entière)
    Log    \${FRUITS}[0]                      # pomme
    Log    \${FRUITS}[-1]                     # cerise
    Log    \${COMPTE}[user]                   # standard_user
    Log    \${COMPTE.password}                # secret_sauce (accès par point, possible avec &{})
    Log    %{PATH}                           # variable d'environnement du système
    Log    %{BASE_URL=https://www.saucedemo.com}    # valeur par défaut si BASE_URL n'existe pas
`,
        },

        /* 2. $ vs @ */
        { type: 'h', text: '2. ${LISTE} ou @{LISTE} ? Le préfixe dit comment utiliser la valeur' },
        {
          type: 'p',
          text: 'Une liste déclarée avec `@{FRUITS}` peut s\'utiliser de deux façons :',
        },
        {
          type: 'list',
          items: [
            '`${FRUITS}` → **un seul argument** : la liste entière.',
            '`@{FRUITS}` → la liste est **dépliée** : chaque élément devient un argument séparé.',
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          code: `
*** Test Cases ***
Scalaire Ou Liste
    Log Many    @{FRUITS}                    # = Log Many    pomme    banane    cerise  (3 arguments)
    Log         \${FRUITS}                    # = 1 seul argument : la liste
    \${taille}=    Get Length    \${FRUITS}    # 3 : Get Length attend UN argument → \${...}
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Écrire `Get Length    @{FRUITS}`. La liste est dépliée en 3 arguments, alors que le mot-clé n'en accepte qu'un : `Keyword 'BuiltIn.Get Length' expected 1 argument, got 3.` Règle simple : `@{}` pour **déplier**, `${}` pour **passer la liste telle quelle**.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Une vieille syntaxe à oublier',
          text: "Dans les anciens tutos, on trouve `@{FRUITS}[0]` pour lire le premier élément. Depuis Robot Framework 4, cette écriture veut dire autre chose. Écris toujours `${FRUITS}[0]`.",
        },

        /* 3. Nombres, booléens et variables intégrées */
        { type: 'h', text: '3. Nombres, booléens et variables intégrées' },
        {
          type: 'p',
          text: "Dans un fichier `.robot`, **tout est texte** par défaut. Pour obtenir un vrai nombre ou un booléen, on utilise la syntaxe `${…}` autour de la valeur.",
        },
        {
          type: 'table',
          head: ['Variable', 'Valeur'],
          rows: [
            ['`${42}`, `${3.14}`', 'Un entier, un décimal'],
            ['`${TRUE}` / `${FALSE}`', 'Les booléens Python `True` / `False`'],
            ['`${None}`', 'Python `None` (absence de valeur)'],
            ['`${EMPTY}`, `@{EMPTY}`, `&{EMPTY}`', 'Chaîne, liste, dictionnaire vides'],
            ['`${SPACE}`', 'Un espace (`${SPACE * 3}` = trois espaces)'],
            ['`${CURDIR}`', 'Le dossier du fichier en cours (parfait pour les chemins)'],
            ['`${EXECDIR}`, `${TEMPDIR}`, `${OUTPUT DIR}`', "Dossier d'exécution, dossier temporaire, dossier des rapports"],
            ['`${TEST NAME}`, `${SUITE NAME}`', 'Le nom du test, de la suite en cours'],
            ['`${TEST STATUS}`', '`PASS` ou `FAIL` (dans un teardown de test)'],
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          code: `
*** Test Cases ***
Compter Les Produits
    # (connexion faite avant…)
    \${nb}=    Get Element Count    css:.inventory_item    # renvoie un ENTIER
    Should Be Equal    \${nb}    6           # ❌ échoue : 6 (integer) != 6 (string)
    Should Be Equal    \${nb}    \${6}        # ✅ entier contre entier
    Should Be Equal As Integers    \${nb}    6    # ✅ convertit les deux côtés
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "Besoin d'un petit calcul ? La syntaxe `${{ … }}` évalue une expression Python : `${{ $nb * 2 }}`, `${{ [1, 2, 3] }}`, `${{ datetime.date.today() }}`.",
        },

        /* 4. Assigner depuis un mot-clé */
        { type: 'h', text: '4. Récupérer le résultat d\'un mot-clé' },
        {
          type: 'code',
          lang: 'robotframework',
          code: `
*** Test Cases ***
Récupérer Des Valeurs
    \${titre}=        Get Text             css:[data-test="title"]   # une valeur
    @{produits}=     Get WebElements      css:.inventory_item       # une liste
    \${a}    \${b}=    Set Variable         premier    second        # plusieurs variables à la fois
    Log    \${titre} / \${a} / \${b}
`,
        },
        {
          type: 'p',
          text: 'Le `=` après le nom est facultatif, mais il rend la lecture plus claire. Ces variables sont **locales** : elles n\'existent que dans le test (ou le mot-clé) où elles sont créées.',
        },

        /* 5. Portée */
        { type: 'h', text: '5. La portée : qui voit quoi ?' },
        {
          type: 'table',
          head: ['Portée', 'Créée par', 'Visible…'],
          rows: [
            [
              '**Locale**',
              '`${x}=  Mot-Clé`, `VAR  ${x}  valeur`, `[Arguments]`',
              "Uniquement dans le test ou le mot-clé en cours. **Pas** dans les mots-clés qu'il appelle.",
            ],
            [
              '**Test**',
              '`Set Test Variable`, `VAR … scope=TEST`',
              'Dans tout le test en cours, y compris les mots-clés appelés.',
            ],
            [
              '**Suite**',
              'Section `*** Variables ***`, imports `Variables` / `Resource`, `Set Suite Variable`, `VAR … scope=SUITE`',
              'Dans la suite (le fichier) en cours. `scope=SUITES` l\'étend aux sous-suites.',
            ],
            [
              '**Globale**',
              '`--variable`, `--variablefile`, `Set Global Variable`, `VAR … scope=GLOBAL`',
              'Partout, dans toutes les suites exécutées.',
            ],
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: '❌ Une variable locale invisible dans un mot-clé',
          code: `
*** Test Cases ***
Exemple De Portée
    \${produit}=    Set Variable    Sauce Labs Backpack
    Afficher Le Produit                         # ❌ Variable '\${produit}' not found.

*** Keywords ***
Afficher Le Produit
    Log    \${produit}
`,
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: '✅ On passe la valeur en argument',
          code: `
*** Test Cases ***
Exemple De Portée
    VAR    \${produit}    Sauce Labs Backpack
    Afficher Le Produit    \${produit}           # ✅ la valeur voyage en argument

*** Keywords ***
Afficher Le Produit
    [Arguments]    \${nom}
    Log    Produit : \${nom}
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'La bonne pratique',
          text: "Passe les valeurs **en arguments** dès que possible. Élargir la portée (`Set Test/Suite/Global Variable`) crée des dépendances cachées : on ne sait plus qui a modifié quoi.",
        },

        /* 6. Set X Variable et VAR */
        { type: 'h', text: '6. Set Test / Suite / Global Variable et la syntaxe VAR' },
        {
          type: 'p',
          text: 'Pour créer une variable **pendant** l\'exécution avec une portée plus large, il y a deux syntaxes. `VAR` est disponible depuis **Robot Framework 7.0** et c\'est la syntaxe recommandée aujourd\'hui.',
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'Syntaxe moderne : VAR (Robot Framework 7+)',
          code: `
*** Test Cases ***
Portées Avec VAR
    VAR    \${locale}       visible ici seulement                 # scope=LOCAL par défaut
    VAR    \${DU_TEST}      visible dans tout le test             scope=TEST
    VAR    \${DE_SUITE}     visible dans toute la suite           scope=SUITE
    VAR    \${GLOBALE}      visible partout                       scope=GLOBAL
    VAR    @{LISTE}        a    b    c                            # une liste
    VAR    &{DICO}         cle=valeur    autre=valeur2           # un dictionnaire
    VAR    \${PHRASE}       Bonjour    le monde    separator=\${SPACE}   # "Bonjour le monde"
`,
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'Syntaxe classique : les mots-clés Set … Variable',
          code: `
*** Keywords ***
Se Connecter En Tant Que
    [Arguments]    \${utilisateur}
    Input Text        id:user-name      \${utilisateur}
    Input Password    id:password       secret_sauce
    Click Button      id:login-button
    Set Test Variable      \${UTILISATEUR_CONNECTE}    \${utilisateur}   # visible dans le reste du test
    Set Suite Variable     \${DERNIERE_CONNEXION}      \${utilisateur}   # visible dans toute la suite
    Set Global Variable    \${ENVIRONNEMENT}           recette          # visible partout

Promouvoir Une Variable Existante
    \${jeton}=    Set Variable    abc123
    Set Test Variable    \${jeton}                   # sans valeur : "promeut" la variable locale
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: 'Convention de nommage : **MAJUSCULES** pour les variables de suite et globales, **minuscules** pour les variables locales. Tu sais ainsi d\'un coup d\'œil d\'où vient une variable.',
        },

        /* 7. Fichiers de variables */
        { type: 'h', text: '7. Les fichiers de variables' },
        {
          type: 'p',
          text: 'Quand les variables deviennent nombreuses (ou dépendent de l\'environnement), on les sort dans un fichier dédié. Trois formats : **Python**, **YAML** et **JSON** (Robot Framework 6.1+).',
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'Python',
              blocks: [
                {
                  type: 'code',
                  lang: 'python',
                  title: 'config/recette.py',
                  code: `
# Chaque variable globale du module (sans _ au début) devient une variable Robot
BASE_URL = "https://www.saucedemo.com"            # → \${BASE_URL}
UTILISATEURS = ["standard_user", "problem_user"]  # → \${UTILISATEURS} ou @{UTILISATEURS}
COMPTE = {"user": "standard_user", "password": "secret_sauce"}   # → \${COMPTE} ou &{COMPTE}

_interne = "ignorée"   # commence par _ : PAS exportée
`,
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  text: "Un dictionnaire venant d'un fichier **Python** est un `dict` classique : `${COMPTE}[user]` fonctionne, mais l'accès par point `${COMPTE.user}` échoue. (Les dictionnaires créés en YAML, en JSON ou avec `&{}` acceptent les deux.)",
                },
              ],
            },
            {
              label: 'YAML',
              blocks: [
                {
                  type: 'code',
                  lang: 'yaml',
                  title: 'config/recette.yaml (nécessite : python -m pip install pyyaml)',
                  code: `
BASE_URL: https://www.saucedemo.com
UTILISATEURS:
  - standard_user
  - problem_user
COMPTE:
  user: standard_user
  password: secret_sauce
`,
                },
              ],
            },
            {
              label: 'JSON',
              blocks: [
                {
                  type: 'code',
                  lang: 'json',
                  title: 'config/recette.json',
                  code: `
{
  "BASE_URL": "https://www.saucedemo.com",
  "UTILISATEURS": ["standard_user", "problem_user"],
  "COMPTE": { "user": "standard_user", "password": "secret_sauce" }
}
`,
                },
              ],
            },
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'Importer un fichier de variables (ou une ressource)',
          code: `
*** Settings ***
Library      SeleniumLibrary
Variables    \${CURDIR}/config/recette.py          # fichier de variables (.py, .yaml ou .json)
Resource     \${CURDIR}/ressources/commun.resource # fichier de mots-clés ET de variables partagés

*** Test Cases ***
Utiliser Les Variables Importées
    Open Browser    \${BASE_URL}    chrome
    Input Text      id:user-name    \${COMPTE}[user]
    [Teardown]      Close Browser
`,
        },

        /* 8. Ligne de commande */
        { type: 'h', text: '8. Les variables en ligne de commande' },
        {
          type: 'p',
          text: "Idéal pour changer d'environnement ou de navigateur **sans toucher aux fichiers** (par exemple en CI) :",
        },
        {
          type: 'code',
          lang: 'bash',
          code: `
# --variable NOM:valeur  (ou -v)  → surcharge \${NOM}
robot --variable NAVIGATEUR:firefox --variable URL:https://www.saucedemo.com tests/

# Navigateur sans fenêtre (noms SeleniumLibrary : headlesschrome, headlessfirefox)
robot -v NAVIGATEUR:headlesschrome tests/

# --variablefile chemin  (ou -V)  → charge tout un fichier de variables
robot --variablefile config/recette.yaml tests/
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Toujours du texte',
          text: "`--variable NB:6` donne la **chaîne** `\"6\"`, pas le nombre 6. Pense à `Should Be Equal As Integers` ou à `${{ int($NB) }}`.",
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Les secrets',
          text: "Pour un mot de passe, préfère une variable d'environnement : `Input Password    id:password    %{SAUCE_PASSWORD}`. Elle ne s'écrit ni dans un fichier versionné, ni dans l'historique du terminal.",
        },

        /* 9. Priorités */
        { type: 'h', text: '9. Qui gagne quand deux variables ont le même nom ?' },
        {
          type: 'list',
          ordered: true,
          items: [
            '**La ligne de commande** (`--variable`, puis `--variablefile`) : priorité maximale **au démarrage**.',
            'La section `*** Variables ***` du fichier de tests.',
            'Les fichiers `Variables` et `Resource` importés (le premier importé gagne).',
          ],
        },
        {
          type: 'p',
          text: 'Exception : une fois l\'exécution lancée, `VAR` et `Set Test/Suite/Global Variable` **écrasent** toute valeur existante dans leur portée, y compris celle venue de la ligne de commande.',
        },

        /* 10. Noms */
        { type: 'h', text: '10. Majuscules, espaces et underscores' },
        {
          type: 'p',
          text: 'Robot Framework **ignore la casse, les espaces et les underscores** dans les noms de variables. Ces trois écritures désignent la même variable :',
        },
        {
          type: 'code',
          lang: 'robotframework',
          code: `
\${Nom Utilisateur}
\${nom_utilisateur}
\${NOMUTILISATEUR}
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Croire qu'on a deux variables différentes (`${url}` et `${URL}`) alors qu'on écrase la même. Choisis **une** convention et tiens-t'y.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'localisateurs',
      title: 'Localiser des éléments',
      blocks: [
        {
          type: 'p',
          text: 'Avec SeleniumLibrary, un localisateur s\'écrit `stratégie:valeur` (ou `stratégie=valeur`).',
        },
        {
          type: 'table',
          head: ['Stratégie', 'Exemple', 'Trouve…'],
          rows: [
            ['`id`', '`id:user-name`', "l'élément avec `id=\"user-name\"`"],
            ['`name`', '`name:user-name`', "l'élément avec `name=\"user-name\"`"],
            ['`class`', '`class:inventory_item`', 'un élément ayant cette classe'],
            ['`tag`', '`tag:input`', 'par nom de balise'],
            ['`link`', '`link:Sauce Labs Backpack`', 'un lien par son texte exact'],
            ['`partial link`', '`partial link:Backpack`', 'un lien par une partie de son texte'],
            ['`css`', '`css:[data-test="username"]`', 'par sélecteur CSS'],
            ['`xpath`', '`xpath://button[text()="Start"]`', 'par XPath'],
            ['`data`', '`data:test:username`', 'par attribut `data-*` (ici `data-test="username"`)'],
          ],
        },
        {
          type: 'p',
          text: 'Sans préfixe, SeleniumLibrary cherche par `id` **ou** `name`. Une valeur qui commence par `//` est traitée comme un XPath.',
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'Les localisateurs dans des variables',
          code: `
*** Variables ***
\${CHAMP_USER}       css:[data-test="username"]
\${CHAMP_MDP}        id:password
\${BOUTON_LOGIN}     id:login-button
\${TITRE}            css:[data-test="title"]

*** Keywords ***
Se Connecter
    [Arguments]    \${utilisateur}    \${mot_de_passe}
    Input Text        \${CHAMP_USER}    \${utilisateur}
    Input Password    \${CHAMP_MDP}     \${mot_de_passe}
    Click Button      \${BOUTON_LOGIN}
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'La bonne pratique',
          text: 'Range les localisateurs et les mots-clés métier (`Se Connecter`, `Ajouter Au Panier`) dans un fichier `.resource` par page : c\'est le Page Object Model, version Robot.',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'attentes',
      title: 'Attentes / synchronisation',
      blocks: [
        {
          type: 'p',
          text: "Avec SeleniumLibrary, `Click Element` ou `Input Text` **n'attendent pas** que l'élément soit visible ou cliquable. Tu utilises les mots-clés `Wait Until …`.",
        },
        {
          type: 'code',
          lang: 'robotframework',
          title: 'attentes.robot',
          code: `
*** Settings ***
Library    SeleniumLibrary    timeout=10s    implicit_wait=0s   # timeout global des "Wait Until"

*** Test Cases ***
Attendre Un Chargement Dynamique
    Open Browser    https://the-internet.herokuapp.com/dynamic_loading/1    chrome
    Click Button    css:#start button
    Wait Until Element Is Visible    css:#finish h4    timeout=10s   # timeout local
    Element Text Should Be           css:#finish h4    Hello World!
    [Teardown]    Close Browser
`,
        },
        {
          type: 'table',
          head: ['Mot-clé', 'Attend que…'],
          rows: [
            ['`Wait Until Element Is Visible`', "l'élément soit visible"],
            ['`Wait Until Element Is Not Visible`', "l'élément disparaisse (un loader, par exemple)"],
            ['`Wait Until Page Contains Element`', "l'élément soit présent dans le DOM"],
            ['`Wait Until Element Is Enabled`', "l'élément soit activé (pas `disabled`)"],
            ['`Wait Until Element Contains`', "l'élément contienne un texte"],
            ['`Wait Until Location Contains`', "l'adresse de la page contienne un texte"],
            ['`Wait Until Keyword Succeeds`', "n'importe quel mot-clé réussisse (ré-essais)"],
          ],
        },
        {
          type: 'code',
          lang: 'robotframework',
          code: `
*** Test Cases ***
Réglages Et Ré-essais
    Set Selenium Timeout    15s          # change le timeout par défaut des "Wait Until" (5 s de base)
    Wait Until Keyword Succeeds    3x    2s    Click Element    id:bouton-capricieux   # 3 essais, 2 s d'écart
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Sleep et Set Selenium Speed',
          text: "`Sleep    5s` est une pause aveugle. `Set Selenium Speed` ralentit **chaque** commande : c'est un outil de **debug** (pour voir ce qui se passe), pas une technique de synchronisation.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: 'Avec la **Browser Library**, les actions attendent automatiquement que l\'élément soit prêt, comme dans Playwright. C\'est l\'une des grandes raisons de son succès.',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'pieges',
      title: 'Les pièges classiques',
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Un seul espace comme séparateur',
          text: "`Input Text id:user-name standard_user` est lu comme **un seul** mot-clé nommé « Input Text id:user-name standard_user », qui n'existe pas. Il faut **deux espaces minimum** entre les cellules.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Confondre ${} et @{}',
          text: '`@{LISTE}` déplie la liste en plusieurs arguments, `${LISTE}` la passe en un seul. Une erreur « expected 1 argument, got 3 » vient presque toujours de là.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Comparer un nombre à du texte',
          text: '`Should Be Equal    ${nb}    6` échoue si `${nb}` est un entier. Utilise `${6}` ou `Should Be Equal As Integers`.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Abuser de Set Global Variable',
          text: "Des variables globales modifiées un peu partout, c'est le chaos : l'ordre des tests change le résultat. Passe les valeurs en arguments.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Oublier le teardown',
          text: 'Sans `Test Teardown    Close Browser` (ou `Suite Teardown    Close All Browsers`), chaque échec laisse un navigateur ouvert.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Sleep au lieu de Wait Until',
          text: '`Sleep` rend la suite lente et fragile. `Wait Until Element Is Visible` attend juste ce qu\'il faut.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Des noms de tests en double',
          text: 'Deux tests portant le même nom dans une suite rendent les rapports illisibles. Robot Framework le signale par un avertissement : écoute-le.',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'bilan',
      title: 'Points forts / points faibles',
      navTitle: 'Points forts / faibles',
      blocks: [
        {
          type: 'proscons',
          pros: [
            'Tests **lisibles par tout le monde**, y compris le métier.',
            'Facile à démarrer pour des testeurs qui ne sont pas développeurs.',
            'Rapports `log.html` / `report.html` très détaillés, inclus d\'office.',
            '**Générique** : web, API, bases de données, SSH, fichiers, mobile (via AppiumLibrary)… dans le même outil.',
            'Extensible en Python : un mot-clé manquant ? Tu l\'écris en quelques lignes.',
          ],
          cons: [
            'Syntaxe des variables et des séparateurs piégeuse au début.',
            'Dès que la logique se complique (boucles, conditions), le code devient moins lisible que du vrai Python.',
            "Avec SeleniumLibrary, on hérite des limites de Selenium (pas d'attente automatique).",
            'Exécution en parallèle via un outil séparé (**Pabot**).',
            'Moins de ressources récentes en ligne que Playwright ou Cypress.',
          ],
        },
      ],
    },
  ],
};

export default robotframework;
