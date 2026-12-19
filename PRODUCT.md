# Product

<!-- impeccable:product-schema 1 -->

> Hinweis: Diese Datei wurde am 2026-12-16 aus dem Repository abgeleitet, ohne Interview.
> Mit *(abgeleitet)* markierte Punkte sind Annahmen und sollten vom Betreiber bestätigt werden.

## Platform

web

## Users

- Primär (bestätigt 2026-12-16): **technisch interessierte Eltern**. Eltern (meist von Kindern zwischen 4 und 12), die verstehen wollen, was KI für Familie, Schule und Kindheit bedeutet, und die mit ihren Kindern selbst etwas ausprobieren möchten. Sie lesen abends auf dem Sofa oder am Handy und bauen Projekte am Wochenende am Küchentisch. *(abgeleitet)*
- Sekundär: Kinder, die die Games4Kids direkt im Browser spielen, meist mit einem Elternteil daneben.

## Product Purpose

Eine zweisprachige (Deutsch Standard, Englisch unter /en/) persönliche Website über Parenting im Zeitalter von KI. Sie verbindet drei Dinge: Gedanken (Essays, Einordnungen), Bauanleitungen (KI-Projekte für Eltern und Kinder, mit Alter, Dauer, Schwierigkeit, Material) und Games4Kids (Lernspiele im Browser). Erfolg: Eltern verlassen die Seite neugierig statt verunsichert und probieren etwas mit ihren Kindern aus.

## Positioning

Geschrieben von einem Elternteil, das beruflich mit KI arbeitet: nicht Ratgeber-Panik und nicht Tech-Jubel, sondern „neugierig und kritisch zugleich“. Statt nur darüber zu schreiben, wird gemeinsam gebaut: jede Idee hat ein Projekt oder ein Spiel, das man selbst anfassen kann.

## Operating Context

Statische Astro-Seite, gehostet auf GitHub Pages unter der eigenen Domain ai4parents.de. Keine Anmeldung, kein Tracking, keine Daten an Dritte (Schriften und Skripte werden selbst gehostet). Spiele laufen eingebettet per iframe oder als Astro-Komponente.

## Capabilities and Constraints

- Sprachen: DE (Standard), EN. UI-Texte in src/i18n/ui.ts.
- Inhalte: Markdown-Collections `blog` und `projects`, Spiele in src/games/registry.ts.
- Keine externen Requests zur Laufzeit (Datenschutz-Versprechen auf der Seite).

## Brand Commitments

- Name: „AI for Parents“. Bereiche heißen „Gedanken“, „Bauanleitungen“, „Games4Kids“.
- Ton: persönlich, warm, Du-Form, neugierig und kritisch zugleich.
- Optik (vom Betreiber entschieden 2026-12-16): das ursprüngliche Design der Seite. Ausprobierte und verworfene Alternativen: Steckspiel aus Holz, clean mit Liquid Glass, Prisma.

## Evidence on Hand

- 2 Artikel, 3 Bauanleitungen, 2 Spiele (DE/EN). Keine Fotos, keine Testimonials, keine Zahlen. Nichts davon erfinden.

## Product Principles

1. Selber machen schlägt drüber reden: jede Seite führt zu etwas, das man mit Kindern tun kann.
2. Weder Panik noch Hype: ruhig erklären, ehrlich einordnen.
3. Privatsphäre von Familien ist nicht verhandelbar: kein Tracking, keine Drittanbieter.

## Accessibility & Inclusion

WCAG 2.1 AA als Ziel *(abgeleitet)*. Spielbereiche müssen für Kinder groß und gut bedienbar sein.
