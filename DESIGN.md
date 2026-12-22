# Design: „Aufbauanleitung“-Farben (aktiv)

Am 2026-12-22 hat der Betreiber das Farbthema aus dem Entwurf „Aufbauanleitung“ für beide Websites
(ai4parents.de und the-ai-teacher.de) freigegeben. Es löst das ursprüngliche cremefarbene Design ab.
Aufbau und Texte der Seiten sind geblieben, übernommen sind Farben, Schrift, Symbole und die Illustration im Kopfbereich.
Die Anleitung selbst (Schrittnummern, Teilelisten) soll **nicht** als Metapher in die Seiten.

## Merkmale

- Kopfbereich mit Navigation in Himmelblau `--sky` über die volle Breite, darunter weiße Seite.
- Karten und Abschnitte in hellem Blau `--mist`, ohne Schatten, Ecken 16px.
- Tinte `--ink` für Text und Knöpfe. Koralle `--accent` für die aktive Navigation und den Knopf im dunklen Abschlussband,
  als Textfarbe nur das dunklere `--accent-ink`. Türkis `--teal` für kleine Überschriften, Gelb `--sun` als Akzent.
- Schrift Barlow, selbst gehostet über `@fontsource/barlow` (keine Anfrage an Google).
- Liniensymbole (Lucide, ISC-Lizenz) in farbigen Kacheln: `src/lib/icons.ts`, `src/components/Icon.astro`.
  Emojis gibt es nur noch in den Spielen, dort sind sie Spielinhalt.
- Illustrationen im Kopfbereich: `src/assets/illustrationen/`, `src/components/Illustration.astro`, je Seite über `art`.
  Auf dem Handy sind sie ausgeblendet, damit der Inhalt zuerst kommt.

Tokens und Bausteine: `src/styles/global.css`. Die Lernplattform (Repo `ai-for-teachers`) nutzt dieselben Werte.
Vorschaubild für geteilte Links: `public/og-image.png`.
