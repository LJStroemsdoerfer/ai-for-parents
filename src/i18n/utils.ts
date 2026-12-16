import { defaultLang, sections, ui, type Lang, type Section, type UIKey } from './ui';

export function isLang(value: unknown): value is Lang {
  return value === 'de' || value === 'en';
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Setzt den Basispfad davor (z. B. /ai-for-parents auf GitHub Pages ohne eigene Domain).
 * Idempotent: Pfade, die schon mit dem Basispfad beginnen, bleiben unverändert.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!base || !path.startsWith('/') || path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}

/** Baut eine URL für einen Bereich (und optional einen Slug) in der gewünschten Sprache. */
export function localizePath(lang: Lang, section: Section = 'home', slug?: string): string {
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const parts = [sections[section][lang], slug].filter(Boolean);
  return withBase(`${prefix}/${parts.join('/')}${parts.length ? '/' : ''}`);
}

export function otherLang(lang: Lang): Lang {
  return lang === 'de' ? 'en' : 'de';
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
