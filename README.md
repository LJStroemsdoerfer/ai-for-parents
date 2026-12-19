# AI for Parents

Zweisprachige Website (Deutsch = Standard, Englisch unter `/en/`) über Parenting in Zeiten von KI.
Gebaut mit [Astro](https://astro.build) als rein statische Seite, gehostet über GitHub Pages.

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

**Eigenständiges Spiel (z. B. ein Claude-Artifact) einbinden:**
1. HTML-Datei nach `public/spiele/<name>/index.html` legen. Externe Schriften und Skripte (Google Fonts, CDNs) lokal daneben ablegen, damit keine Daten an Dritte gehen.
2. In `src/games/registry.ts` einen Eintrag mit `embed: '/spiele/<name>/'` anlegen. Die Spielseite bindet es dann als iframe ein, mit Vollbild-Knopf.

Die **Games4Kids Lernwelt** (`public/spiele/lernwelt/`) ist eine Kopie des Claude-Artifacts „Games4Kids“.
Ändert sich das Artifact, muss die Kopie neu übernommen werden. Ein direktes iframe auf claude.ai ist nicht möglich,
weil claude.ai das Einbetten auf fremden Seiten verbietet.

**UI-Texte** (Navigation, Buttons, Überschriften) stehen in `src/i18n/ui.ts`, URL-Segmente pro Sprache ebenfalls dort.

## Deployment über GitHub Pages

Jeder Push auf `main` baut die Seite über `.github/workflows/deploy.yml` und veröffentlicht sie automatisch.
Manuell anstoßen geht unter **Actions → Deploy to GitHub Pages → Run workflow**.

Einmalige Einrichtung: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Steht die Quelle auf „Deploy from a branch“, baut GitHub zusätzlich mit Jekyll und dieser Lauf schlägt fehl.

- Eigene Domain: **https://ai4parents.de** (registriert bei checkdomain). In **Settings → Pages → Custom domain**
  steht `ai4parents.de`, „Enforce HTTPS“ ist an. `public/CNAME` hält die Domain zusätzlich im Repo fest.
  DNS bei checkdomain: A-Records für `@` auf `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  (optional AAAA auf `2606:50c0:8000::153` bis `2606:50c0:8003::153`), `www` als CNAME auf `ljstroemsdoerfer.github.io`.
- Adresse und Basispfad kommen beim Build aus den Pages-Einstellungen. Ohne verbundene Domain läuft die Seite
  weiter unter https://ljstroemsdoerfer.github.io/ai-for-parents/. Nach einer Domain-Änderung einmal neu deployen.
- Interne Links immer über `localizePath()` oder `withBase()` aus `src/i18n/utils.ts` bauen, damit sie auch unter dem Unterpfad funktionieren.

## Vor dem Livegang

- [ ] Impressum und Datenschutz mit echten Angaben füllen (`src/pages/impressum.astro`, `src/pages/datenschutz.astro`)
- [ ] Eigene Domain in den Pages-Einstellungen verbinden (ai4parents.de)
- [ ] Beispielinhalte ersetzen

## Design

Das Design ist in `DESIGN.md` beschrieben, die Produktgrundlagen in `PRODUCT.md`.
Der Design-Skill [Impeccable](https://github.com/pbakaus/impeccable) liegt unter `.claude/skills/impeccable/`
und steht damit in jeder Claude-Code-Sitzung in diesem Repo als `/impeccable` zur Verfügung.
