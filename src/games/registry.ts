import type { Lang } from '../i18n/ui';
import type { IconName } from '../lib/icons';

/**
 * Alle Games4Kids an einem Ort.
 * Neues Spiel: Komponente in src/components/games/ anlegen,
 * hier eintragen und in src/views/GamePage.astro der `components`-Map hinzufügen.
 */
export interface Game {
  slug: string;
  icon: IconName;
  age: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  learning: Record<Lang, string>;
  /**
   * Eigenständiges Spiel als statische Seite unter public/ (z. B. ein exportiertes Claude-Artifact).
   * Wird per iframe eingebunden statt über eine Astro-Komponente.
   */
  embed?: string;
  /** Sprachen, in denen das Spiel selbst spielbar ist (Standard: beide) */
  playableIn?: Lang[];
  /** Slug der passenden Bauanleitung je Sprache (src/content/projects/{de,en}/) */
  guide?: Record<Lang, string>;
}

export const games: Game[] = [
  {
    slug: 'lernwelt',
    guide: { de: 'lernspiel-mit-ki-bauen', en: 'build-a-learning-game-with-ai' },
    icon: 'blocks',
    age: '4–8',
    embed: '/spiele/lernwelt/',
    playableIn: ['de'],
    title: { de: 'Games4Kids Lernwelt', en: 'Games4Kids Learning World' },
    description: {
      de: 'Eine bunte Klötzchenwelt mit Blocks, Fußball, Vulkan und Weltall. Finde die Fragezeichen, löse Aufgaben und sammle Sterne und neue Freunde.',
      en: 'A colourful block world with Blocks, Football, Volcano and Space. Find the question marks, solve puzzles and collect stars and new friends.',
    },
    learning: {
      de: 'Trainiert Rechnen, Buchstaben, räumliches Denken und Wissen über Tiere. Der Fortschritt wird nur lokal im Browser gespeichert. Einstellungen für Eltern gibt es im Spiel unter „Für Eltern“.',
      en: 'Practises maths, letters, spatial thinking and knowledge about animals. Progress is stored only locally in the browser. Parents find settings in the game under “Für Eltern”.',
    },
  },
  {
    slug: 'buchstaben-memory',
    guide: { de: 'buchstaben-memory-bauen', en: 'build-a-letter-memory' },
    icon: 'case-sensitive',
    age: '3–6',
    title: { de: 'Buchstaben-Memory', en: 'Letter Memory' },
    description: {
      de: 'Finde die Paare: Welcher Buchstabe gehört zu welchem Bild? B wie Banane, M wie Maus. Jede Karte wird vorgelesen.',
      en: 'Find the pairs: which letter goes with which picture? B as in bear, M as in moon. Every card is read aloud.',
    },
    learning: {
      de: 'Trainiert Anlaute und Buchstabenformen, ganz ohne Lesen. Die Sprachausgabe läuft lokal im Browser. Tipp: Sprecht den Laut gemeinsam nach („Mmm wie Maus“), das hilft mehr als der Buchstabenname.',
      en: 'Practises initial sounds and letter shapes, no reading required. Speech runs locally in the browser. Tip: say the sound together (“mmm as in moon”), that helps more than the letter name.',
    },
  },
  {
    slug: 'buchstaben-nachspuren',
    guide: { de: 'buchstaben-nachspuren-bauen', en: 'build-a-letter-tracing-game' },
    icon: 'pencil',
    age: '3–6',
    title: { de: 'Buchstaben nachspuren', en: 'Letter Tracing' },
    description: {
      de: 'Fahr mit dem Finger die Pfeile nach und schreib deinen ersten Buchstaben. A wie Affe, M wie Maus. Alles wird vorgelesen.',
      en: 'Follow the arrows with your finger and write your first letters. A as in apple, M as in moon. Everything is read aloud.',
    },
    learning: {
      de: 'Übt Laut, Buchstabenform und Schreibrichtung zugleich: oben anfangen, von links nach rechts, Strich für Strich in der richtigen Reihenfolge. Am besten auf dem Tablet mit dem Finger. Tipp: Malt den Buchstaben danach gemeinsam mit dem Finger in die Luft oder auf den Rücken.',
      en: 'Practises sound, letter shape and writing direction at once: start at the top, left to right, line by line in the right order. Best on a tablet with a finger. Tip: afterwards, draw the letter together in the air or on each other’s back.',
    },
  },
  {
    slug: 'anlaut-zoo',
    guide: { de: 'anlaut-zoo-bauen', en: 'build-a-sound-zoo' },
    icon: 'paw-print',
    age: '3–6',
    title: { de: 'Anlaut-Zoo', en: 'Sound Zoo' },
    description: {
      de: 'Ein Tier wird vorgesprochen, du tippst den Anfangsbuchstaben. Jedes erkannte Tier zieht in deinen Zoo ein.',
      en: 'An animal is read aloud and you tap the letter it starts with. Every animal you get right moves into your zoo.',
    },
    learning: {
      de: 'Trainiert das Heraushören des ersten Lauts, eine der wichtigsten Vorläuferfähigkeiten fürs Lesen. Tipp: Sprecht den Anlaut gedehnt mit („Mmmaus“) und sucht danach im Zimmer Dinge mit demselben Laut.',
      en: 'Practises hearing the first sound of a word, one of the most important skills before learning to read. Tip: stretch the first sound together (“mmmouse”) and then hunt for things in the room that start the same way.',
    },
  },
  {
    slug: 'silben-klatschen',
    guide: { de: 'silben-klatschen-bauen', en: 'build-a-syllable-clapping-game' },
    icon: 'hand',
    age: '4–6',
    title: { de: 'Silben klatschen', en: 'Clap the Syllables' },
    description: {
      de: 'Ba-na-ne! Hör dir das Wort an, klatsch mit und tipp an, wie oft du geklatscht hast.',
      en: 'Ba-na-na! Listen to the word, clap along and tap how many times you clapped.',
    },
    learning: {
      de: 'Silben hören ist ein Baustein der phonologischen Bewusstheit, die Kitas und Vorschulen gezielt fördern. Wichtig: wirklich mitklatschen oder mitstampfen, der Körper hilft beim Zählen. Die Schnecke spricht das Wort extra langsam.',
      en: 'Hearing syllables is a building block of phonological awareness, which nurseries and preschools deliberately practise. Important: really clap or stomp along, the body helps with counting. The snail button says the word extra slowly.',
    },
  },
  {
    slug: 'reim-paare',
    guide: { de: 'reim-paare-bauen', en: 'build-a-rhyming-game' },
    icon: 'music',
    age: '4–6',
    title: { de: 'Reim-Paare', en: 'Rhyme Pairs' },
    description: {
      de: 'Haus und Maus, Kuh und Schuh: Finde das Bild, das sich reimt. Alles wird vorgelesen.',
      en: 'Cat and hat, moon and spoon: find the picture that rhymes. Everything is read aloud.',
    },
    learning: {
      de: 'Reime erkennen heißt, auf das Ende eines Wortes zu hören statt auf seine Bedeutung. Das ist ein großer Schritt Richtung Lesen. Tipp: Erfindet danach Quatschreime, auch Wörter, die es gar nicht gibt („Haus, Maus, Glaus“).',
      en: 'Spotting rhymes means listening to the end of a word instead of its meaning. That is a big step towards reading. Tip: afterwards make up silly rhymes, even with words that do not exist (“cat, hat, zat”).',
    },
  },
  {
    slug: 'mengen-zahlen',
    guide: { de: 'mengen-und-zahlen-bauen', en: 'build-a-counting-game' },
    icon: 'hash',
    age: '3–6',
    title: { de: 'Mengen & Zahlen', en: 'Count & Match' },
    description: {
      de: 'Wie viele Äpfel sind es? Zähl die Bilder und tipp die richtige Zahl an. Bis 5 oder bis 10.',
      en: 'How many apples are there? Count the pictures and tap the right number. Up to 5 or up to 10.',
    },
    learning: {
      de: 'Verbindet Menge und Ziffer. Die Bilder stehen in Fünferreihen wie im Zehnerfeld aus der Grundschule, so lernen Kinder Mengen auch auf einen Blick zu erkennen. Antippen zählt laut mit: jedes Bild genau einmal.',
      en: 'Connects quantities with numerals. The pictures sit in rows of five like the ten frame used in primary school, so children also learn to see amounts at a glance. Tapping counts aloud: each picture exactly once.',
    },
  },
  {
    slug: 'muster-fortsetzen',
    guide: { de: 'muster-spiel-bauen', en: 'build-a-pattern-game' },
    icon: 'repeat',
    age: '4–7',
    title: { de: 'Muster fortsetzen', en: 'Continue the Pattern' },
    description: {
      de: 'Rot, blau, rot, blau … was kommt als Nächstes? Finde die Regel und setz das Muster fort.',
      en: 'Red, blue, red, blue … what comes next? Find the rule and continue the pattern.',
    },
    learning: {
      de: 'Muster erkennen ist die Grundlage für Mathe und fürs Programmieren: Eine Regel finden, die sich wiederholt. Genau so arbeitet übrigens auch KI, sie sucht Muster in Daten. Tipp: Legt danach Muster mit Legosteinen oder Besteck.',
      en: 'Spotting patterns is the basis of maths and coding: finding a rule that repeats. That is also how AI works, it looks for patterns in data. Tip: afterwards build patterns with Lego bricks or cutlery.',
    },
  },
  {
    slug: 'schwimmt-oder-sinkt',
    guide: { de: 'schwimmt-oder-sinkt-bauen', en: 'build-a-float-or-sink-game' },
    icon: 'life-buoy',
    age: '4–8',
    title: { de: 'Schwimmt oder sinkt?', en: 'Float or Sink?' },
    description: {
      de: 'Apfel, Schlüssel, Kerze: Erst raten, dann ins Wasser damit. Mit kurzer Erklärung, warum.',
      en: 'Apple, key, candle: guess first, then into the water. With a short explanation why.',
    },
    learning: {
      de: 'Erst eine Vermutung aufstellen, dann prüfen: So funktioniert Naturwissenschaft. Falsch raten ist ausdrücklich erlaubt, gerade die Überraschungen bleiben hängen. Tipp: Macht es danach mit einer Schüssel Wasser in echt nach!',
      en: 'Make a guess first, then test it: that is how science works. Guessing wrong is completely fine, the surprises are what stick. Tip: afterwards try it for real with a bowl of water!',
    },
  },
  {
    slug: 'gefuehle-erkennen',
    guide: { de: 'gefuehle-spiel-bauen', en: 'build-a-feelings-game' },
    icon: 'smile',
    age: '3–7',
    title: { de: 'Gefühle erkennen', en: 'Name the Feeling' },
    description: {
      de: 'Fröhlich, traurig, wütend, ängstlich oder überrascht? Erkenne Gefühle in Gesichtern und Alltagssituationen.',
      en: 'Happy, sad, angry, scared or surprised? Spot feelings in faces and everyday situations.',
    },
    learning: {
      de: 'Gefühle benennen können hilft Kindern, mit ihnen umzugehen. Bei den Situationen gibt es oft mehr als eine gute Antwort, sprecht darüber. Und eine schöne Frage für danach: Kann eine KI Gefühle erkennen? Und hat sie selbst welche?',
      en: 'Being able to name feelings helps children deal with them. In the situations there is often more than one good answer, so talk about it. And a nice question for afterwards: can an AI recognise feelings? And does it have any itself?',
    },
  },
  {
    slug: 'sortier-roboter',
    guide: { de: 'sortier-roboter-bauen', en: 'build-a-sorting-robot' },
    icon: 'bot',
    age: '5–9',
    title: { de: 'Sortier-Roboter', en: 'Sorting Robot' },
    description: {
      de: 'Bring dem Roboter bei, Obst und Gemüse zu unterscheiden. Dann schau, was er gelernt hat!',
      en: 'Teach the robot to tell fruit from vegetables. Then see what it has learned!',
    },
    learning: {
      de: 'So lernt KI aus Beispielen: Der Roboter kann nur so gut sortieren, wie du ihn trainierst. Probier mal absichtlich falsche Antworten!',
      en: 'This is how AI learns from examples: the robot can only sort as well as you train it. Try giving wrong answers on purpose!',
    },
  },
];

export function getGame(slug: string) {
  return games.find((g) => g.slug === slug);
}
