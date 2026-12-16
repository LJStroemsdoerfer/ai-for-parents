import type { Section } from '../i18n/ui';

/**
 * Jede Rubrik hat ihre Form und Lackfarbe, wie die Klötze einer Formensortierbox.
 * Gedanken = Kreis (rot), Bauanleitungen = Quadrat (grün), Games4Kids = Dreieck (gelb), Über = Bogen (Holz).
 */
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'arch';

export const sectionShape: Partial<Record<Section, ShapeKind>> = {
  blog: 'circle',
  projects: 'square',
  games: 'triangle',
  about: 'arch',
};

/** Pfade in einer 100x100-Box. */
export const shapePath: Record<ShapeKind, string> = {
  circle: 'M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z',
  square: 'M18 8h64a10 10 0 0 1 10 10v64a10 10 0 0 1-10 10H18A10 10 0 0 1 8 82V18A10 10 0 0 1 18 8z',
  triangle: 'M43.1 12a8 8 0 0 1 13.8 0l36 64a8 8 0 0 1-6.9 12H14a8 8 0 0 1-6.9-12z',
  arch: 'M8 90V52a42 42 0 0 1 84 0v38a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z',
};
