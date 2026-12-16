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
}

export const games: Game[] = [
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
