import type { Lang } from '../i18n/ui';

/**
 * Alle Games4Kids an einem Ort.
 * Neues Spiel: Komponente in src/components/games/ anlegen,
 * hier eintragen und in src/views/GamePage.astro der `components`-Map hinzufügen.
 */
export interface Game {
  slug: string;
  icon: string;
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
}

export const games: Game[] = [
  {
    slug: 'lernwelt',
    icon: '🧱',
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
    icon: '🔤',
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
    slug: 'sortier-roboter',
    icon: '🤖',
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
