# AI for Parents

Zweisprachige Website (Deutsch = Standard, Englisch unter `/en/`) über Parenting in Zeiten von KI.
Gebaut mit [Astro](https://astro.build) als rein statische Seite, gehostet über Cloudflare.

## Bereiche

| Bereich | Deutsch | Englisch | Inhalte liegen in |
| --- | --- | --- | --- |
| Gedanken (Thought Leadership) | `/blog/` | `/en/blog/` | `src/content/blog/{de,en}/*.md` |
| Bauanleitungen | `/bauanleitungen/` | `/en/projects/` | `src/content/projects/{de,en}/*.md` |
| Games4Kids | `/games4kids/` | `/en/games4kids/` | `src/games/registry.ts` + `src/components/games/` |
| Über, Impressum, Datenschutz | `/ueber/` … | `/en/about/` … | `src/pages/` |

## Lokal starten

Voraussetzung: Node.js 22.23 oder neuer (siehe `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # baut nach ./dist
npm run preview  # testet den Build lokal
```

## Neuen Inhalt anlegen

**Artikel oder Bauanleitung:** Markdown-Datei in den passenden Sprachordner legen. Der Dateiname wird zur URL.
Damit der Sprachumschalter direkt auf die Übersetzung springt, in beiden Sprachversionen denselben
`translationKey` setzen. Die Felder stehen in `src/content.config.ts`; mit `draft: true` erscheint ein
Beitrag nur lokal.

```md
---
title: Mein Artikel
description: Ein Satz für Vorschau und Suchmaschinen.
pubDate: 2027-01-10
translationKey: mein-artikel
tags: [Schule]
---
```

Bauanleitungen brauchen zusätzlich `age`, `duration`, `difficulty` (`easy` | `medium` | `hard`) und optional `materials`.

**Neues Spiel:**
1. Komponente unter `src/components/games/MeinSpiel.astro` anlegen (bekommt `lang` als Prop, siehe `SortierRoboter.astro`).
2. Metadaten (Titel, Beschreibung, Alter in DE und EN) in `src/games/registry.ts` eintragen.
3. Komponente in der `components`-Map in `src/views/GamePage.astro` registrieren.

**UI-Texte** (Navigation, Buttons, Überschriften) stehen in `src/i18n/ui.ts`, URL-Segmente pro Sprache ebenfalls dort.

## Deployment über Cloudflare

Die Seite ist komplett statisch, es braucht also weder Server noch Adapter.

1. Im Cloudflare-Dashboard unter **Workers & Pages → Create → Pages → Connect to Git** dieses Repository verbinden.
2. Build-Einstellungen:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Umgebungsvariable `NODE_VERSION` = `22.23.5` (falls die `.nvmrc` nicht erkannt wird)
3. Production branch auswählen (z. B. `main`). Jeder Push dorthin deployt automatisch, andere Branches bekommen Vorschau-URLs.
4. Eigene Domain unter **Custom domains** verbinden und dann in `astro.config.mjs` bei `site` eintragen.

## Vor dem Livegang

- [ ] Impressum und Datenschutz mit echten Angaben füllen (`src/pages/impressum.astro`, `src/pages/datenschutz.astro`)
- [ ] Echte Domain in `astro.config.mjs` (`site`) eintragen
- [ ] Beispielinhalte ersetzen
