import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type ContentCollection = 'blog' | 'projects';
type Entry<C extends ContentCollection> = CollectionEntry<C>;

export function langOf(entry: { id: string }): Lang {
  return entry.id.startsWith('en/') ? 'en' : 'de';
}

export function slugOf(entry: { id: string }): string {
  return entry.id.split('/').slice(1).join('/');
}

export function keyOf(entry: Entry<ContentCollection>): string {
  return entry.data.translationKey ?? slugOf(entry);
}

/** Alle veröffentlichten Einträge einer Sprache, neueste zuerst. */
export async function getEntries<C extends ContentCollection>(collection: C, lang: Lang): Promise<Entry<C>[]> {
  const entries = (await getCollection(collection)) as Entry<C>[];
  return entries
    .filter((e) => langOf(e) === lang && (import.meta.env.DEV || !e.data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Für getStaticPaths der Detailseiten. */
export async function entryPaths<C extends ContentCollection>(collection: C, lang: Lang) {
  const entries = await getEntries(collection, lang);
  return entries.map((entry) => ({ params: { slug: slugOf(entry) }, props: { entry } }));
}

/** Findet die Übersetzung eines Eintrags (oder undefined). */
export async function findTranslation<C extends ContentCollection>(collection: C, entry: Entry<C>, target: Lang) {
  const others = await getEntries(collection, target);
  return others.find((o) => keyOf(o) === keyOf(entry));
}
