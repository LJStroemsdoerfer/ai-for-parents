import { defaultLang, sections, ui, type Lang, type Section, type UIKey } from './ui';

export function isLang(value: unknown): value is Lang {
  return value === 'de' || value === 'en';
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Baut eine URL für einen Bereich (und optional einen Slug) in der gewünschten Sprache. */
export function localizePath(lang: Lang, section: Section = 'home', slug?: string): string {
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const parts = [sections[section][lang], slug].filter(Boolean);
  return `${prefix}/${parts.join('/')}${parts.length ? '/' : ''}` || '/';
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
