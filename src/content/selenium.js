/* Chapitre Selenium : exemples en Python (pytest) et Java (JUnit 5), Selenium 4.x */

const selenium = {
  id: 'selenium',
  title: 'Selenium',
  emoji: '🕹️',
  accent: '#43B02A',
  kicker: 'Framework n°1',
  tagline: 'Le vétéran qui télécommande tous les navigateurs.',
  cardMeta: 'Java · Python · C# · JavaScript · Ruby',
  intro:
    "Né en 2004, Selenium est le doyen de la bande. Son moteur, WebDriver, est même devenu un standard officiel du W3C : tous les navigateurs le parlent.",

  comparison: {
    langages: 'Java, Python, C#, JavaScript, Ruby (+ Kotlin via Java)',
    navigateurs: 'Chrome, Edge, Firefox, Safari',
    vitesse: '🟡 Moyenne (chaque action = un aller-retour HTTP avec le driver)',
    apprentissage: '🟠 Moyenne à élevée : il faut aussi choisir runner, rapports, structure',
    attentes: '❌ Non : attentes explicites à écrire (`WebDriverWait`)',
    parallele: 'Via le runner (pytest-xdist, JUnit) et Selenium Grid',
    onglets: '✅ Onglets, fenêtres, iframes, multi-domaines',
    api: '❌ Pas inclus (on ajoute requests, REST Assured…)',
    outillage: 'Selenium IDE (enregistreur), Grid ; le reste dépend du runner',
    licence: 'Apache 2.0, gratuit',
    ideal: "Grandes équipes Java/C#/Python, large panel de navigateurs, écosystème existant (Grid, Appium pour le mobile)",
  },

  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cest-quoi',
      title: "C'est quoi ?",
      blocks: [
        {
          type: 'p',
          text: "Selenium WebDriver est une **bibliothèque** qui pilote un vrai navigateur depuis ton code. C'est une **télécommande universelle** : ton script appuie sur les boutons, le navigateur obéit. Tu l'utilises en Java, Python, C#, JavaScript ou Ruby.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Selenium n'est **pas** un framework de test complet : il ne sait ni organiser tes tests, ni produire un rapport. On l'associe toujours à un **runner** : **pytest** en Python, **JUnit 5** en Java.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'installation',
      title: 'Installation',
      blocks: [
        {
          type: 'tabs',
          tabs: [
            {
              label: 'Python',
              blocks: [
                { type: 'p', text: 'Prérequis : **Python 3.9 ou plus récent** (vérifie avec `python --version`).' },
                {
                  type: 'code',
                  lang: 'bash',
                  code: `
# 1. Crée un environnement virtuel (une "boîte" isolée pour les dépendances du projet)
python -m venv .venv

# 2. Active-le
#    Windows (PowerShell) :
.venv\\Scripts\\Activate.ps1
#    macOS / Linux :
source .venv/bin/activate

# 3. Installe Selenium et le runner pytest
python -m pip install selenium pytest

# 4. Vérifie
python -c "import selenium; print(selenium.__version__)"
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'p',
                  text: 'Prérequis : un **JDK 11 minimum** (17 ou 21 conseillé) et **Maven**. Ajoute ces dépendances dans ton `pom.xml` :',
                },
                {
                  type: 'code',
                  lang: 'xml',
                  title: 'pom.xml (extrait)',
                  code: `
<dependencies>
  <!-- Selenium WebDriver (inclut tous les drivers et les attentes) -->
  <dependency>
    <groupId>org.seleniumhq.selenium</groupId>
    <artifactId>selenium-java</artifactId>
    <version>4.27.0</version>
  </dependency>
  <!-- JUnit 5 : le runner de tests (inclut les tests paramétrés) -->
  <dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.11.4</version>
    <scope>test</scope>
  </dependency>
</dependencies>

<build>
  <plugins>
    <!-- Le plugin qui lance les tests avec "mvn test" -->
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-surefire-plugin</artifactId>
      <version>3.5.2</version>
    </plugin>
  </plugins>
</build>
`,
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  text: 'Ces numéros de version fonctionnent, mais vérifie la dernière version sur [Maven Central](https://central.sonatype.com/artifact/org.seleniumhq.selenium/selenium-java) avant de démarrer un projet.',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Plus besoin de télécharger chromedriver',
          text: "Depuis Selenium 4.6, **Selenium Manager** est inclus : il détecte ton navigateur et télécharge automatiquement le bon driver. Si un vieux tuto te dit de télécharger `chromedriver.exe` à la main, il est périmé.",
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
          text: 'Scénario : se connecter sur Sauce Demo et vérifier que la page « Products » s\'affiche. Chaque ligne est commentée.',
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
                  title: 'test_login.py',
                  code: `
from selenium import webdriver                                    # le pilote de navigateur
from selenium.webdriver.common.by import By                       # les stratégies de localisation
from selenium.webdriver.support.ui import WebDriverWait           # l'outil d'attente explicite
from selenium.webdriver.support import expected_conditions as EC  # les conditions à attendre


def test_connexion_reussie():                    # pytest lance toute fonction qui commence par test_
    driver = webdriver.Chrome()                  # ouvre Chrome (Selenium Manager gère le driver)
    try:
        driver.get("https://www.saucedemo.com")  # va sur la page de connexion

        driver.find_element(By.ID, "user-name").send_keys("standard_user")  # tape l'identifiant
        driver.find_element(By.ID, "password").send_keys("secret_sauce")    # tape le mot de passe
        driver.find_element(By.ID, "login-button").click()                  # clique sur "Login"

        attente = WebDriverWait(driver, timeout=10)                         # attendra 10 s maximum...
        titre = attente.until(                                              # ...que le titre soit visible
            EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-test='title']"))
        )

        assert titre.text == "Products"                        # vérifie le texte du titre
        assert driver.current_url.endswith("/inventory.html")  # vérifie l'adresse de la page
    finally:
        driver.quit()                            # ferme TOUJOURS le navigateur, même si le test échoue
`,
                },
                { type: 'p', text: 'Lance-le :' },
                { type: 'code', lang: 'bash', code: 'pytest test_login.py -v' },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  title: 'src/test/java/LoginTest.java',
                  code: `
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LoginTest {

    private WebDriver driver;                    // le navigateur, partagé par les méthodes de la classe

    @BeforeEach                                  // exécuté AVANT chaque test
    void ouvrirNavigateur() {
        driver = new ChromeDriver();             // ouvre Chrome (Selenium Manager gère le driver)
    }

    @Test                                        // marque la méthode comme un test
    void connexionReussie() {
        driver.get("https://www.saucedemo.com");                           // va sur la page
        driver.findElement(By.id("user-name")).sendKeys("standard_user");  // tape l'identifiant
        driver.findElement(By.id("password")).sendKeys("secret_sauce");    // tape le mot de passe
        driver.findElement(By.id("login-button")).click();                 // clique sur "Login"

        WebDriverWait attente = new WebDriverWait(driver, Duration.ofSeconds(10));  // 10 s maximum
        WebElement titre = attente.until(                                           // attend le titre
                ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-test='title']")));

        assertEquals("Products", titre.getText());                         // vérifie le texte
        assertTrue(driver.getCurrentUrl().endsWith("/inventory.html"));    // vérifie l'adresse
    }

    @AfterEach                                   // exécuté APRÈS chaque test, même en cas d'échec
    void fermerNavigateur() {
        if (driver != null) {
            driver.quit();                       // ferme le navigateur ET le processus du driver
        }
    }
}
`,
                },
                { type: 'p', text: 'Lance-le :' },
                { type: 'code', lang: 'bash', code: 'mvn test' },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Pourquoi une attente dès le premier test ?',
          text: "Après le clic, la page change. Sans attente, Selenium peut chercher le titre **avant** qu'il n'existe et lever une `NoSuchElementException`… une fois sur dix. Ces tests « qui échouent au hasard » s'appellent des tests **flaky**.",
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
          text: "Avec Selenium, il n'y a **pas de système de variables spécial** : tu utilises celles de ton langage (Python ou Java). Mais certaines variables sont piégeuses : le driver, les éléments, les données de test et la configuration.",
        },

        /* 1. Variables du langage */
        { type: 'h', text: '1. Les variables du langage' },
        {
          type: 'p',
          text: "En Python, une variable n'a pas de type déclaré. En Java, si (`String`, `int`, `WebElement`…). Dans les deux cas, les valeurs fixes vont dans des **constantes** en MAJUSCULES.",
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
                  code: `
URL = "https://www.saucedemo.com"   # constante : convention MAJUSCULES (rien n'empêche de la modifier)
TIMEOUT = 10                         # int

utilisateur = "standard_user"        # variable : le type est deviné (str)
produits_attendus = 6                # int
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
class Constantes {
    static final String URL = "https://www.saucedemo.com";      // final = non modifiable
    static final Duration TIMEOUT = Duration.ofSeconds(10);
}

// Dans une méthode :
String utilisateur = "standard_user";   // type explicite
var produitsAttendus = 6;               // Java 10+ : le type (int) est déduit
`,
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Copier-coller `\"https://www.saucedemo.com\"` dans 40 tests. Le jour où l'URL change, tu as 40 fichiers à modifier.",
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'La bonne pratique',
          text: "Une valeur utilisée plus d'une fois devient une constante, définie **à un seul endroit** (et idéalement lue depuis la configuration, voir plus bas).",
        },

        /* 2. Le driver */
        { type: 'h', text: '2. Le driver : une variable à part' },
        {
          type: 'p',
          text: 'La variable `driver` représente **un navigateur ouvert**. Elle coûte cher (quelques secondes à créer) et doit **toujours** être fermée avec `quit()`.',
        },
        {
          type: 'code',
          lang: 'python',
          title: '❌ À ne pas faire',
          code: `
from selenium import webdriver

driver = webdriver.Chrome()   # ❌ créé au chargement du fichier, partagé par TOUS les tests


def test_un():
    driver.get("https://www.saucedemo.com")   # l'état (cookies, page) fuit vers le test suivant


def test_deux():
    driver.get("https://www.saucedemo.com")
    driver.close()   # ❌ close() ferme la fenêtre, mais pas le processus chromedriver
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Confondre `close()` (ferme **la fenêtre** courante) et `quit()` (ferme **tout** : fenêtres, session et processus du driver). Avec `close()`, des processus `chromedriver` fantômes s'accumulent et finissent par ralentir la machine.",
        },
        {
          type: 'p',
          text: 'La bonne pratique : **un driver neuf par test**, créé et détruit automatiquement par le runner.',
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
                  title: 'conftest.py (chargé automatiquement par pytest)',
                  code: `
import pytest
from selenium import webdriver


@pytest.fixture
def driver():
    d = webdriver.Chrome()   # SETUP : un navigateur neuf pour chaque test
    yield d                  # le test s'exécute ici, avec d comme argument "driver"
    d.quit()                 # TEARDOWN : toujours exécuté, même si le test échoue
`,
                },
                {
                  type: 'code',
                  lang: 'python',
                  title: 'test_accueil.py',
                  code: `
def test_titre_de_la_page(driver):           # pytest injecte la fixture "driver" par son nom
    driver.get("https://www.saucedemo.com")
    assert driver.title == "Swag Labs"
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
class AccueilTest {

    private WebDriver driver;   // champ d'instance : JUnit 5 crée une instance de classe PAR test

    @BeforeEach
    void setUp() {
        driver = new ChromeDriver();
    }

    @Test
    void titreDeLaPage() {
        driver.get("https://www.saucedemo.com");
        assertEquals("Swag Labs", driver.getTitle());
    }

    @AfterEach
    void tearDown() {
        if (driver != null) driver.quit();
    }
}
`,
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  text: 'Si tu lances les tests **en parallèle** et que tu ranges le driver dans un champ `static` (dans une classe de base, par exemple), utilise un `ThreadLocal<WebDriver>` : sinon deux tests se partagent le même navigateur.',
                },
              ],
            },
          ],
        },

        /* 3. WebElement */
        { type: 'h', text: '3. WebElement : une photo, pas une vidéo' },
        {
          type: 'p',
          text: "`find_element` renvoie un **WebElement** : une référence vers **un nœud précis** du DOM, à un instant T. C'est une photo. Si la page se recharge ou si le framework JavaScript redessine cet élément, la photo ne correspond plus à rien.",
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
                  title: '❌ Élément périmé',
                  code: `
champ = driver.find_element(By.ID, "user-name")  # photo du champ à l'instant T
driver.refresh()                                  # la page est reconstruite : nouveau DOM
champ.send_keys("standard_user")                  # 💥 StaleElementReferenceException
`,
                },
                {
                  type: 'code',
                  lang: 'python',
                  title: '✅ On stocke le "comment le trouver"',
                  code: `
CHAMP_USER = (By.ID, "user-name")   # un tuple (stratégie, valeur) : réutilisable à l'infini

driver.refresh()
driver.find_element(*CHAMP_USER).send_keys("standard_user")  # recherche fraîche, au bon moment
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  title: '❌ Élément périmé',
                  code: `
WebElement champ = driver.findElement(By.id("user-name"));  // photo du champ à l'instant T
driver.navigate().refresh();                                 // nouveau DOM
champ.sendKeys("standard_user");                             // 💥 StaleElementReferenceException
`,
                },
                {
                  type: 'code',
                  lang: 'java',
                  title: '✅ On stocke le "comment le trouver"',
                  code: `
By champUser = By.id("user-name");      // un objet By est réutilisable à l'infini

driver.navigate().refresh();
driver.findElement(champUser).sendKeys("standard_user");   // recherche fraîche
`,
                },
              ],
            },
          ],
        },
        {
          type: 'p',
          text: "Et quand plusieurs éléments correspondent ? `find_element` (Java : `findElement`) renvoie le **premier** et lève une exception s'il n'y en a aucun. `find_elements` (Java : `findElements`) renvoie une **liste**, vide si rien n'est trouvé.",
        },
        {
          type: 'code',
          lang: 'python',
          code: `
# Sur la page des produits, après connexion :
produits = driver.find_elements(By.CLASS_NAME, "inventory_item")   # liste de WebElement
assert len(produits) == 6

absents = driver.find_elements(By.ID, "n-existe-pas")   # [] : pas d'exception
assert absents == []
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: 'Stocke des **localisateurs** (`By`), pas des **éléments** (`WebElement`). Cherche l\'élément juste avant de t\'en servir.',
        },

        /* 4. Page Object */
        { type: 'h', text: '4. Ranger ses localisateurs : le Page Object Model' },
        {
          type: 'p',
          text: "Le **Page Object Model (POM)** regroupe, pour chaque page, ses localisateurs (en constantes) et ses actions (en méthodes). Les tests ne manipulent plus de sélecteurs : ils parlent métier.",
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
                  title: 'pages/login_page.py',
                  code: `
from selenium.webdriver.common.by import By


class LoginPage:
    URL = "https://www.saucedemo.com"

    # Variables de classe : les localisateurs de la page, définis une seule fois
    CHAMP_USER = (By.ID, "user-name")
    CHAMP_MDP = (By.ID, "password")
    BOUTON_LOGIN = (By.ID, "login-button")
    MESSAGE_ERREUR = (By.CSS_SELECTOR, "[data-test='error']")

    def __init__(self, driver):
        self.driver = driver   # variable d'instance : le driver du test en cours

    def ouvrir(self):
        self.driver.get(self.URL)
        return self

    def se_connecter(self, utilisateur, mot_de_passe):
        self.driver.find_element(*self.CHAMP_USER).send_keys(utilisateur)
        self.driver.find_element(*self.CHAMP_MDP).send_keys(mot_de_passe)
        self.driver.find_element(*self.BOUTON_LOGIN).click()

    def message_erreur(self):
        return self.driver.find_element(*self.MESSAGE_ERREUR).text
`,
                },
                {
                  type: 'code',
                  lang: 'python',
                  title: 'test_login_pom.py',
                  code: `
from pages.login_page import LoginPage


def test_utilisateur_bloque(driver):
    page = LoginPage(driver).ouvrir()
    page.se_connecter("locked_out_user", "secret_sauce")
    assert page.message_erreur() == "Epic sadface: Sorry, this user has been locked out."
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  title: 'src/test/java/pages/LoginPage.java',
                  code: `
package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {
    private static final String URL = "https://www.saucedemo.com";

    // Constantes : les localisateurs de la page, définis une seule fois
    private static final By CHAMP_USER = By.id("user-name");
    private static final By CHAMP_MDP = By.id("password");
    private static final By BOUTON_LOGIN = By.id("login-button");
    private static final By MESSAGE_ERREUR = By.cssSelector("[data-test='error']");

    private final WebDriver driver;   // le driver du test en cours

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public LoginPage ouvrir() {
        driver.get(URL);
        return this;
    }

    public void seConnecter(String utilisateur, String motDePasse) {
        driver.findElement(CHAMP_USER).sendKeys(utilisateur);
        driver.findElement(CHAMP_MDP).sendKeys(motDePasse);
        driver.findElement(BOUTON_LOGIN).click();
    }

    public String messageErreur() {
        return driver.findElement(MESSAGE_ERREUR).getText();
    }
}
`,
                },
              ],
            },
          ],
        },

        /* 5. Données de test */
        { type: 'h', text: '5. Les données de test : un test, plusieurs jeux de données' },
        {
          type: 'p',
          text: "Plutôt que d'écrire trois fois le même test avec des valeurs différentes, on le **paramètre** : le runner l'exécute une fois par jeu de données.",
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
                  title: 'test_login_refuse.py',
                  code: `
import pytest
from selenium.webdriver.common.by import By


@pytest.mark.parametrize(
    "utilisateur, message",          # noms des variables injectées dans le test
    [
        ("locked_out_user", "Epic sadface: Sorry, this user has been locked out."),
        ("inconnu", "Epic sadface: Username and password do not match any user in this service"),
    ],
)
def test_connexion_refusee(driver, utilisateur, message):
    driver.get("https://www.saucedemo.com")
    driver.find_element(By.ID, "user-name").send_keys(utilisateur)
    driver.find_element(By.ID, "password").send_keys("secret_sauce")
    driver.find_element(By.ID, "login-button").click()
    erreur = driver.find_element(By.CSS_SELECTOR, "[data-test='error']")
    assert erreur.text == message
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

// ... dans la classe de test (avec le driver en @BeforeEach / @AfterEach)

@ParameterizedTest(name = "connexion refusée pour {0}")
@CsvSource({
    "locked_out_user, 'Epic sadface: Sorry, this user has been locked out.'",
    "inconnu,         'Epic sadface: Username and password do not match any user in this service'"
})
void connexionRefusee(String utilisateur, String messageAttendu) {
    driver.get("https://www.saucedemo.com");
    driver.findElement(By.id("user-name")).sendKeys(utilisateur);
    driver.findElement(By.id("password")).sendKeys("secret_sauce");
    driver.findElement(By.id("login-button")).click();
    String message = driver.findElement(By.cssSelector("[data-test='error']")).getText();
    assertEquals(messageAttendu, message);
}
`,
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'La virgule traîtresse',
                  text: "Le message `Sorry, this user…` contient une virgule, qui est aussi le séparateur de `@CsvSource`. Sans les **apostrophes** autour du texte, JUnit découpe la ligne en trois valeurs et le test plante.",
                },
              ],
            },
          ],
        },

        /* 6. Configuration */
        { type: 'h', text: '6. Les fichiers de configuration et les secrets' },
        {
          type: 'p',
          text: "L'URL, le navigateur ou le mot de passe changent selon l'environnement (local, recette, CI). On les sort du code : **fichier de config** pour les valeurs par défaut, **variables d'environnement** pour les secrets et les surcharges.",
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'Python',
              blocks: [
                {
                  type: 'code',
                  lang: 'properties',
                  title: '.env (à ajouter dans .gitignore !)',
                  code: `
BASE_URL=https://www.saucedemo.com
NAVIGATEUR=chrome
SAUCE_PASSWORD=secret_sauce
`,
                },
                {
                  type: 'code',
                  lang: 'python',
                  title: 'config.py (nécessite : python -m pip install python-dotenv)',
                  code: `
import os

from dotenv import load_dotenv
from selenium import webdriver

load_dotenv()   # lit le fichier .env (s'il existe) et remplit os.environ

BASE_URL = os.getenv("BASE_URL", "https://www.saucedemo.com")   # valeur par défaut si absente
NAVIGATEUR = os.getenv("NAVIGATEUR", "chrome")
MOT_DE_PASSE = os.environ["SAUCE_PASSWORD"]   # obligatoire : KeyError explicite si oubliée


def creer_driver():
    if NAVIGATEUR == "firefox":
        return webdriver.Firefox()
    if NAVIGATEUR == "edge":
        return webdriver.Edge()
    options = webdriver.ChromeOptions()
    if os.getenv("HEADLESS") == "1":
        options.add_argument("--headless=new")   # Chrome sans fenêtre (pratique en CI)
    return webdriver.Chrome(options=options)
`,
                },
                {
                  type: 'p',
                  text: 'Une variable d\'environnement définie dans le terminal **l\'emporte** sur le fichier `.env` (par défaut, `load_dotenv()` n\'écrase pas l\'existant) :',
                },
                {
                  type: 'code',
                  lang: 'bash',
                  code: `
# macOS / Linux
NAVIGATEUR=firefox HEADLESS=1 pytest

# Windows (PowerShell)
$env:NAVIGATEUR="firefox"; $env:HEADLESS="1"; pytest
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'properties',
                  title: 'src/test/resources/config.properties',
                  code: `
base.url=https://www.saucedemo.com
navigateur=chrome
`,
                },
                {
                  type: 'code',
                  lang: 'java',
                  title: 'src/test/java/Config.java',
                  code: `
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

public final class Config {
    private static final Properties PROPS = new Properties();

    static {   // exécuté une seule fois, au premier usage de la classe
        try (InputStream in = Config.class.getClassLoader().getResourceAsStream("config.properties")) {
            if (in == null) throw new IllegalStateException("config.properties introuvable");
            PROPS.load(in);
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
    }

    private Config() {}

    /** Une propriété système (-Dcle=valeur) l'emporte sur le fichier. */
    public static String get(String cle) {
        return System.getProperty(cle, PROPS.getProperty(cle));
    }

    /** Les secrets viennent des variables d'environnement, jamais du fichier. */
    public static String motDePasse() {
        String mdp = System.getenv("SAUCE_PASSWORD");
        if (mdp == null) throw new IllegalStateException("Variable d'environnement SAUCE_PASSWORD manquante");
        return mdp;
    }
}
`,
                },
                {
                  type: 'code',
                  lang: 'bash',
                  code: `
# Utilise : driver.get(Config.get("base.url"));
mvn test -Dbase.url=https://www.saucedemo.com -Dnavigateur=firefox
`,
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Écrire un vrai mot de passe dans le code, puis faire `git push`. Il est désormais dans l'historique Git **pour toujours** (même si tu le supprimes au commit suivant).",
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'La bonne pratique',
          text: "Valeurs par défaut non sensibles dans un fichier versionné, secrets dans des variables d'environnement (ou le gestionnaire de secrets de ta CI). Le fichier `.env` va dans `.gitignore`.",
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
          text: "Pour agir sur un élément, il faut d'abord dire à Selenium **comment le trouver**. C'est le rôle de `By`, avec 8 stratégies :",
        },
        {
          type: 'table',
          head: ['Stratégie', 'Python', 'Java', 'Exemple de valeur'],
          rows: [
            ['id', '`By.ID`', '`By.id()`', '`"user-name"`'],
            ['name', '`By.NAME`', '`By.name()`', '`"user-name"`'],
            ['Classe CSS', '`By.CLASS_NAME`', '`By.className()`', '`"inventory_item"` (une seule classe)'],
            ['Balise', '`By.TAG_NAME`', '`By.tagName()`', '`"input"`'],
            ['Texte exact du lien', '`By.LINK_TEXT`', '`By.linkText()`', '`"Sauce Labs Backpack"`'],
            ['Texte partiel du lien', '`By.PARTIAL_LINK_TEXT`', '`By.partialLinkText()`', '`"Backpack"`'],
            ['Sélecteur CSS', '`By.CSS_SELECTOR`', '`By.cssSelector()`', `\`"[data-test='username']"\``],
            ['XPath', '`By.XPATH`', '`By.xpath()`', `\`"//button[text()='Start']"\``],
          ],
        },
        {
          type: 'h',
          text: 'Par ordre de préférence',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Un attribut de test dédié** (`data-test`, `data-testid`) : posé exprès pour les tests, il ne change pas quand le design change.',
            "**Un `id` stable** : unique par définition (s'il n'est pas généré automatiquement, comme `input-4821`).",
            '**Un sélecteur CSS court** : `button.login`, `form [name=\'email\']`.',
            "**XPath** : quand il faut chercher par texte ou remonter vers un parent. Puissant, mais plus difficile à lire.",
          ],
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
                  code: `
from selenium.webdriver.common.by import By
from selenium.webdriver.support.relative_locator import locate_with

driver.find_element(By.CSS_SELECTOR, "[data-test='username']")    # attribut de test
driver.find_element(By.ID, "password")                            # id
driver.find_element(By.CSS_SELECTOR, "input[type='submit']")      # CSS
driver.find_element(By.XPATH, "//*[@data-test='title']")          # XPath équivalent

# Chercher DANS un élément (le contexte de recherche devient l'élément)
premier_produit = driver.find_elements(By.CLASS_NAME, "inventory_item")[0]
nom = premier_produit.find_element(By.CLASS_NAME, "inventory_item_name").text

# Localisateur relatif (Selenium 4) : "le input situé au-dessus du champ mot de passe"
champ_user = driver.find_element(locate_with(By.TAG_NAME, "input").above({By.ID: "password"}))
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
import static org.openqa.selenium.support.locators.RelativeLocator.with;

driver.findElement(By.cssSelector("[data-test='username']"));   // attribut de test
driver.findElement(By.id("password"));                          // id
driver.findElement(By.cssSelector("input[type='submit']"));     // CSS
driver.findElement(By.xpath("//*[@data-test='title']"));        // XPath équivalent

// Chercher DANS un élément
WebElement premierProduit = driver.findElements(By.className("inventory_item")).get(0);
String nom = premierProduit.findElement(By.className("inventory_item_name")).getText();

// Localisateur relatif (Selenium 4)
WebElement champUser = driver.findElement(with(By.tagName("input")).above(By.id("password")));
`,
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'CLASS_NAME et les classes multiples',
          text: "`By.CLASS_NAME` n'accepte **qu'une seule** classe. `By.CLASS_NAME, \"btn btn_primary\"` provoque une erreur de sélecteur invalide. Pour combiner plusieurs classes, passe en CSS : `By.CSS_SELECTOR, \".btn.btn_primary\"`.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Le XPath absolu',
          text: "`/html/body/div[1]/div/div[2]/form/input[3]` casse dès qu'un développeur ajoute un `div`. Ne copie jamais le « Copy full XPath » des DevTools.",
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
          text: "Ton script va beaucoup plus vite que la page. Selenium **n'attend pas** qu'un élément apparaisse ou devienne cliquable : c'est à toi de le lui demander. Il existe trois types d'attentes.",
        },

        { type: 'h', text: '1. Attente implicite : un réglage global' },
        {
          type: 'p',
          text: "Chaque `find_element` réessaie pendant N secondes avant d'abandonner. Elle ne vérifie que la **présence** dans le DOM, pas la visibilité ni la cliquabilité.",
        },
        {
          type: 'tabs',
          tabs: [
            { label: 'Python', blocks: [{ type: 'code', lang: 'python', code: 'driver.implicitly_wait(5)   # en secondes, valable pour toute la session' }] },
            { label: 'Java', blocks: [{ type: 'code', lang: 'java', code: 'driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));' }] },
          ],
        },

        { type: 'h', text: '2. Attente explicite : la bonne méthode' },
        {
          type: 'p',
          text: "On attend **une condition précise** sur **un élément précis** : visible, cliquable, contenant un texte… Exemple sur une page qui affiche « Hello World! » environ 5 secondes après un clic :",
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
                  code: `
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver.get("https://the-internet.herokuapp.com/dynamic_loading/1")
driver.find_element(By.CSS_SELECTOR, "#start button").click()

attente = WebDriverWait(driver, 10)   # vérifie la condition toutes les 0,5 s, 10 s maximum
message = attente.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "#finish h4")))
assert message.text == "Hello World!"

# D'autres conditions utiles :
# EC.element_to_be_clickable((By.ID, "login-button"))
# EC.text_to_be_present_in_element((By.ID, "status"), "Terminé")
# EC.url_contains("/inventory.html")
# EC.invisibility_of_element_located((By.ID, "loader"))

# Une condition sur mesure : une fonction qui reçoit le driver
attente.until(lambda d: len(d.find_elements(By.CLASS_NAME, "inventory_item")) == 6)
`,
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'Les doubles parenthèses',
                  text: "`EC.visibility_of_element_located(By.ID, \"finish\")` lève une `TypeError` : la condition attend **un seul** argument, un tuple. Écris `EC.visibility_of_element_located((By.ID, \"finish\"))`.",
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
driver.get("https://the-internet.herokuapp.com/dynamic_loading/1");
driver.findElement(By.cssSelector("#start button")).click();

WebDriverWait attente = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement message = attente.until(
        ExpectedConditions.visibilityOfElementLocated(By.cssSelector("#finish h4")));
assertEquals("Hello World!", message.getText());

// D'autres conditions utiles :
// ExpectedConditions.elementToBeClickable(By.id("login-button"))
// ExpectedConditions.textToBePresentInElementLocated(By.id("status"), "Terminé")
// ExpectedConditions.urlContains("/inventory.html")
// ExpectedConditions.invisibilityOfElementLocated(By.id("loader"))
`,
                },
              ],
            },
          ],
        },

        { type: 'h', text: '3. Fluent wait : l\'attente sur mesure' },
        {
          type: 'p',
          text: "Une attente explicite dont tu règles **tout** : fréquence de vérification et exceptions à ignorer pendant l'attente. Ici, la page ajoute l'élément au DOM seulement à la fin du chargement :",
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
                  code: `
from selenium.common.exceptions import NoSuchElementException

driver.get("https://the-internet.herokuapp.com/dynamic_loading/2")
driver.find_element(By.CSS_SELECTOR, "#start button").click()

attente = WebDriverWait(
    driver,
    timeout=10,
    poll_frequency=0.25,                          # vérifie toutes les 250 ms
    ignored_exceptions=[NoSuchElementException],  # "pas encore là" n'est pas une erreur
)
message = attente.until(lambda d: d.find_element(By.CSS_SELECTOR, "#finish h4"))
assert message.text == "Hello World!"
`,
                },
              ],
            },
            {
              label: 'Java',
              blocks: [
                {
                  type: 'code',
                  lang: 'java',
                  code: `
import org.openqa.selenium.NoSuchElementException;   // ⚠️ pas java.util.NoSuchElementException !
import org.openqa.selenium.support.ui.FluentWait;
import org.openqa.selenium.support.ui.Wait;

driver.get("https://the-internet.herokuapp.com/dynamic_loading/2");
driver.findElement(By.cssSelector("#start button")).click();

Wait<WebDriver> attente = new FluentWait<>(driver)
        .withTimeout(Duration.ofSeconds(10))
        .pollingEvery(Duration.ofMillis(250))
        .ignoring(NoSuchElementException.class);

WebElement message = attente.until(d -> d.findElement(By.cssSelector("#finish h4")));
assertEquals("Hello World!", message.getText());
`,
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Ne mélange pas implicite et explicite',
          text: "La documentation officielle de Selenium le dit noir sur blanc : combiner les deux donne des temps d'attente **imprévisibles** (par exemple, 10 s d'implicite + 15 s d'explicite peut provoquer un timeout au bout de 20 s). Choisis l'attente explicite et laisse l'implicite à 0.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "`time.sleep(5)` / `Thread.sleep(5000)` n'est **pas** une attente : c'est une sieste. Trop courte, le test échoue ; trop longue, ta suite devient interminable. Utilise `WebDriverWait`.",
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
          title: 'Les sleep partout',
          text: '`time.sleep()` rend les tests lents **et** instables. Remplace chaque sleep par une attente explicite sur la condition que tu attends vraiment.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Oublier quit()',
          text: 'Sans `driver.quit()` dans un `finally`, une fixture ou un `@AfterEach`, chaque test en échec laisse un navigateur ouvert. Au bout de 50 tests, la machine rame.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Garder des WebElement en mémoire',
          text: '`StaleElementReferenceException` : l\'élément stocké a été redessiné. Stocke le localisateur (`By`) et relance la recherche.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Des tests qui dépendent les uns des autres',
          text: "Le test 2 suppose que le test 1 a déjà ajouté un produit au panier ? Le jour où on lance le test 2 seul (ou en parallèle), il échoue. Chaque test doit préparer **son propre** état de départ.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Des sélecteurs fragiles',
          text: 'XPath absolus, classes de style (`.css-1x2y3z`), index (`div[3]`) : préfère un `data-test` ou un `id` stable.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Mélanger attentes implicite et explicite',
          text: 'Les durées se combinent de façon imprévisible. Une seule stratégie : explicite.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "Tout tester par l'interface",
          text: "Créer 10 comptes via le formulaire avant chaque test, c'est lent. Prépare les données par une API ou en base, et garde l'interface pour ce que tu testes vraiment.",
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
            'Standard **W3C** : supporté officiellement par Chrome, Firefox, Edge et Safari.',
            '**5 langages** officiels : il s\'intègre à presque toutes les équipes.',
            'Écosystème immense : **Selenium Grid** pour exécuter à distance, **Appium** pour le mobile, des services cloud.',
            'Communauté gigantesque : ton erreur a déjà une réponse quelque part.',
            'Gratuit et open source (Apache 2.0).',
          ],
          cons: [
            "**Pas d'attente automatique** : il faut synchroniser à la main.",
            "Ce n'est qu'une bibliothèque : runner, rapports, captures, retries sont à assembler toi-même.",
            "Plus verbeux et souvent plus lent que les outils récents.",
            'Pas d\'outil de debug intégré comparable au Trace Viewer de Playwright ou au time travel de Cypress.',
            "Interception réseau limitée (possible via BiDi / CDP, mais moins simple).",
          ],
        },
      ],
    },
  ],
};

export default selenium;
