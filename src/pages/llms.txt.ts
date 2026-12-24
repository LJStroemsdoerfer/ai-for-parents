import type { APIRoute } from 'astro';
import { getEntries, slugOf } from '../lib/content';
import { games } from '../games/registry';
import { SHOW_CERTIFICATE_PAGES } from '../data/visibility';
import { localizePath } from '../i18n/utils';

/**
 * llms.txt (https://llmstxt.org): kompakte Übersicht der Seite für KI-Assistenten.
 * Wird bei jedem Build aus den Inhalten erzeugt, muss also nicht gepflegt werden.
 */
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const [blog, projects] = await Promise.all([getEntries('blog', 'de'), getEntries('projects', 'de')]);
  const [blogEn, projectsEn] = await Promise.all([getEntries('blog', 'en'), getEntries('projects', 'en')]);

  const lines = [
    '# AI for Parents',
    '',
    '> Deutschsprachige Seite (mit englischer Version) für Eltern zur Frage: Wie bereiten wir unsere Kinder aufs Zeitalter mit KI vor? Mit Einordnungen von Studien und Leitfäden, Schritt-für-Schritt-Bauanleitungen für KI-Projekte mit Kindern und kostenlosen Lernspielen für Kinder von 3 bis 8 Jahren, ohne Werbung und ohne Tracking.',
    '',
    'Autor: Lukas Jan Stroemsdoerfer aus Wiesbaden, Papa und KI-Praktiker, arbeitet seit vielen Jahren mit Daten und KI und lehrt an Hochschulen. Haltung: Kinder sollen KI früh kennenlernen, die ersten Schritte aber immer gemeinsam mit ihren Eltern machen, nie allein. Er hält auf Anfrage Vorträge für Elternabende und Schulen.',
    '',
    '## Gedanken (Artikel für Eltern)',
    ...blog.map((e) => `- [${e.data.title}](${url(localizePath('de', 'blog', slugOf(e)))}): ${e.data.description}`),
    '',
    '## Bauanleitungen (KI-Projekte mit Kindern)',
    ...projects.map((e) => `- [${e.data.title}](${url(localizePath('de', 'projects', slugOf(e)))}): Alter ${e.data.age}, Dauer ${e.data.duration}. ${e.data.description}`),
    '',
    '## Games4Kids (Lernspiele im Browser)',
    ...games.map((g) => `- [${g.title.de}](${url(localizePath('de', 'games', g.slug))}): Alter ${g.age}. ${g.description.de}`),
    '',
    '## Über die Seite',
    `- [Über mich](${url(localizePath('de', 'about'))})`,
    ...(SHOW_CERTIFICATE_PAGES
      ? [
          `- [Für Schulen: Zertifikat „KI spielend lehren“](${url(localizePath('de', 'schools'))}): Online-Fortbildung für Lehrkräfte mit vier Modulen, angepasst an Klasse 1 bis Oberstufe, dazu Vorträge und Elternabende auf Anfrage`,
          `- [Für Kitas: Zertifikat „KI spielend entdecken“](${url(localizePath('de', 'kitas'))}): Fortbildung für Erzieherinnen und Erzieher mit vier kurzen Modulen und 16 Spielen für Kinder von 4 bis 6 Jahren, ohne Bildschirm und ohne Lesen`,
        ]
      : []),
    `- [Kontakt](${url(localizePath('de', 'contact'))})`,
    '',
    '## Optional',
    `- [English version](${url(localizePath('en'))})`,
    ...blogEn.map((e) => `- [${e.data.title}](${url(localizePath('en', 'blog', slugOf(e)))})`),
    ...projectsEn.map((e) => `- [${e.data.title}](${url(localizePath('en', 'projects', slugOf(e)))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
