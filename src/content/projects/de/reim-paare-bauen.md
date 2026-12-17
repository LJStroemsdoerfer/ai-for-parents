---
title: Ein Reim-Spiel mit KI bauen
description: Wie das Spiel Reim-Paare funktioniert und wie ihr mit Claude ein Spiel baut, bei dem euer Kind Reime hört, ganz ohne Lesen.
pubDate: 2026-12-17
translationKey: build-rhyming-game
age: "4–6 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Ein Lieblingsbuch mit Reimen
tags: [Lernspiel, Claude, Sprache, Vorschule]
---

Bei den [Reim-Paaren](../../games4kids/reim-paare/) zeigt das Spiel ein Bild, zum Beispiel ein Haus, und fragt: „Was reimt sich auf Haus? Maus, Kuh oder Zahn?“
Euer Kind tippt auf das passende Bild. Gefundene Reime sammeln sich unten.

Reime erkennen heißt, auf das **Ende** eines Wortes zu hören und die Bedeutung kurz zu vergessen. Für viele Kinder ist das ein echter Aha-Moment.

## Schritt 1: Reimpaare sammeln

Lest ein Reimbuch vor und lasst das letzte Wort weg: „Da kommt die Maus aus ihrem …?“
Dann sucht ihr Paare, für die es ein gutes Bild gibt:

- **Gut:** Haus und Maus, Kuh und Schuh, Nase und Hase, Zahn und Hahn.
- **Vorsicht:** Paare, die nur im Dialekt reimen (Bär und Meer) oder bei denen das Bild unklar ist (Traum).

Wichtig ist: Jedes Paar sollte eine **eigene Reimfamilie** sein. Sonst reimt sich ein falsches Bild zufällig doch.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Reim-Spiel für Kinder von 4 bis 6 Jahren als einzelne HTML-Seite.
Oben ein großes Emoji mit Wort, z. B. 🏠 Haus.
Der Browser fragt laut (Web Speech API, Deutsch): „Was reimt sich auf Haus? Maus, Kuh oder Zahn?“
Darunter drei große Bildknöpfe, einer reimt sich. Die anderen beiden kommen aus anderen Reimpaaren.
Richtig: „Ja! Haus und Maus, das reimt sich!“ Falsch: Knopf wird grau, nochmal probieren.
8 Runden mit Sternen. Unsere Paare: Haus/Maus 🏠🐭, Kuh/Schuh 🐄👟, ...
```

## Schritt 3: Testen und verbessern

- „Mal soll das erste, mal das zweite Wort die Frage sein.“
- „Sag bei einer falschen Antwort, welches Wort gewählt wurde: ‚Kuh reimt sich nicht auf Haus.‘“
- „Lies die Antwortmöglichkeiten gleich mit vor, mein Kind kann noch nicht lesen.“

## Was technisch drinsteckt

- **Paare statt Regeln:** Das Spiel weiß nicht, was ein Reim ist. Es kennt nur eure Paare. Ob zwei Wörter sich reimen, entscheidet ihr beim Sammeln.
- **Ablenker aus anderen Familien:** Weil jedes Paar eine eigene Reimfamilie ist, sind die falschen Antworten garantiert falsch.
- **Gemeinsamer Unterbau:** Sterne, Vorlesen und Sammel-Leiste teilt sich das Spiel mit den anderen Spielen auf dieser Seite.

## Ideen zum Weiterbauen

- **Reim-Memory:** Das Buchstaben-Memory mit Reimpaaren statt Buchstabe und Bild.
- **Quatschreime:** Das Kind erfindet ein Wort, ihr nehmt es auf und spielt es ab.
- **Reim-Detektiv:** Drei Bilder, welches reimt sich *nicht*?

## Worauf ihr achten solltet

- **KI reimt nicht immer sauber:** Lasst euch von Claude Paare vorschlagen, aber sprecht jedes laut. „Sonne“ und „Tonne“ reimen sich, aber kennt euer Kind eine Tonne?
- **Kurze Wörter zuerst:** Einsilbige Paare sind am leichtesten.

## Gesprächsimpuls

> Was reimt sich auf deinen Namen? Und kann ein Computer Gedichte schreiben, die sich reimen?
