---
title: Einen Anlaut-Zoo mit KI bauen
description: Wie der Anlaut-Zoo funktioniert und wie ihr mit Claude in einem Nachmittag ein Spiel baut, bei dem euer Kind den ersten Laut von Tiernamen heraushört.
pubDate: 2026-12-17
translationKey: build-sound-zoo
age: "3–6 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Ein paar Tierfiguren oder ein Tierbuch
tags: [Lernspiel, Claude, Buchstaben, Vorschule]
---

Im [Anlaut-Zoo](../../games4kids/anlaut-zoo/) erscheint ein Tier und wird vorgesprochen: „Mit welchem Buchstaben fängt Maus an?“
Euer Kind tippt auf einen von drei oder vier Buchstaben. Stimmt es, zieht das Tier in den eigenen Zoo ein, der unten im Bild wächst.

Den ersten Laut eines Wortes heraushören (den **Anlaut**) ist eine der wichtigsten Fähigkeiten vor dem Lesenlernen.
Das Spiel ist bewusst schlicht: Ein Bild, ein gesprochenes Wort, wenige Knöpfe.

## Schritt 1: Den Zoo ohne Bildschirm spielen

Stellt ein paar Tierfiguren auf den Tisch und spielt „Ich höre was, was du nicht hörst“: „Ich höre ein **Mmm** am Anfang.“
Dabei merkt ihr schnell, welche Tiere sich eignen:

- **Gut:** Maus, Affe, Löwe, Fisch, Zebra. Der erste Laut ist deutlich und passt zum Buchstaben.
- **Schwierig:** Schaf, Storch, Eule, Vogel. „Sch“, „Schd“, „Oi“ und „F“ passen nicht zum geschriebenen Buchstaben.

Schreibt die guten Tiere mit ihrem Buchstaben und einem Emoji auf. Das ist eure Datenliste.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Lernspiel für Kinder von 3 bis 6 Jahren als einzelne HTML-Seite.
Es erscheint ein großes Tier-Emoji, und der Browser fragt laut
(Web Speech API, Deutsch): „Mit welchem Buchstaben fängt Maus an?“
Darunter drei große Knöpfe mit Buchstaben (groß und klein), einer davon ist richtig.
Bei richtiger Antwort: „Richtig! M wie Maus“, das Tier wandert in eine Zoo-Leiste.
Bei falscher Antwort wird der Knopf grau, und das Kind darf nochmal.
8 Runden, für jede Runde mit richtiger Antwort im ersten Versuch gibt es einen Stern.
Hier sind unsere Tiere: A Affe 🐒, B Bär 🐻, D Dino 🦕, ...
```

## Schritt 3: Testen und verbessern

Lasst euer Kind spielen und beobachtet. Typische Verbesserungen danach:

- „Zeig den Tiernamen erst nach der Antwort, sonst lesen größere Geschwister vor.“
- „Markiere nach der Antwort den ersten Buchstaben im Wort farbig.“
- „Füge einen Knopf ‚Nochmal hören‘ hinzu.“
- „Das gleiche Tier kommt zu oft. Zieh die Tiere wie aus einem Stapel, bis alle einmal dran waren.“
- „Für Eltern: Wahl zwischen 3 und 4 Buchstaben.“

## Was technisch drinsteckt

- **Ablenker:** Die falschen Buchstaben werden zufällig aus den anderen Tieren gezogen. So kommen nur Buchstaben vor, die das Kind im Spiel auch richtig kennenlernen kann.
- **Stapel statt Zufall:** Ein gemischter Stapel sorgt dafür, dass sich Tiere erst wiederholen, wenn alle einmal dran waren.
- **Vorlesen im Browser:** Die Sprachausgabe läuft lokal, ohne Server und ohne Konto.
- **Ein Unterbau für viele Spiele:** Sterne, Vorlesen, Sammel-Leiste und „Nochmal versuchen“ stecken auf dieser Seite in einem gemeinsamen Baustein. Wer mehrere Spiele baut, kann Claude bitten, so einen Unterbau einmal anzulegen und für jedes Spiel nur die Runden auszutauschen.

## Ideen zum Weiterbauen

- **Endlaute:** „Womit hört Maus auf?“ Deutlich schwerer und ein guter nächster Schritt.
- **Eigene Fotos:** Statt Emojis Fotos von euren Kuscheltieren.
- **Bauernhof oder Meer:** Andere Welten mit eigenen Tieren.

## Worauf ihr achten solltet

- **Laut vor Buchstabenname:** Sagt „Mmm“ statt „Em“. Die Sprachausgabe sagt den Buchstabennamen, sprecht den Laut also selbst dazu.
- **Ihr prüft die Liste:** KI schlägt gern Tiere wie „Eule“ für E vor. Hört jedes Wort laut ab.

## Gesprächsimpuls

> Mit welchem Laut fängt dein Name an? Welches Tier würde in deinem Zoo neben dir wohnen?
