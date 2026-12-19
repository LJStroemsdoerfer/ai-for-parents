---
title: Ein Muster-Spiel mit KI bauen
description: Wie das Spiel Muster fortsetzen funktioniert und wie ihr mit Claude ein Spiel baut, bei dem euer Kind Regeln in Reihen findet, die Grundlage für Mathe, Programmieren und KI.
pubDate: 2026-12-17
translationKey: build-pattern-game
age: "4–7 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Bunte Bausteine, Perlen oder Besteck
tags: [Lernspiel, Claude, Mathe, Logik]
---

Bei [Muster fortsetzen](../../games4kids/muster-fortsetzen/) sieht euer Kind eine Reihe wie 🔴 🔵 🔴 🔵 🔴 und eine Lücke.
Die Frage: „Was kommt als Nächstes?“ Auf der Stufe „knifflig“ werden die Muster länger, zum Beispiel 🐶 🐱 🐱 🐶 🐱 🐱.

Muster erkennen heißt, eine **Regel** zu finden, die sich wiederholt. Das ist die Grundlage für Mathe und Programmieren. Und es ist genau das, was KI tut: Sie sucht Muster in sehr vielen Daten.

## Schritt 1: Muster legen

Legt mit Bausteinen eine Reihe: rot, blau, rot, blau. Euer Kind legt weiter. Dann tauscht ihr: Euer Kind legt ein Muster, ihr setzt es fort.
Ihr werdet sehen, dass Muster unterschiedlich schwer sind:

- **AB:** rot, blau, rot, blau. Für die meisten Vierjährigen gut machbar.
- **AAB:** rot, rot, blau. Etwas schwerer.
- **ABC** und **AABB:** knifflig, eher ab fünf.

Diese Stufen sind schon fast der Bauplan für das Spiel.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Muster-Spiel für Kinder von 4 bis 7 Jahren als einzelne HTML-Seite.
Es erscheint eine Reihe aus Emojis, die einem Muster folgt, und am Ende eine Lücke mit „?“.
Muster leicht: AB und AAB. Muster knifflig: ABB, ABC und AABB.
Zeige das Muster mindestens zweimal ganz, damit man die Regel erkennen kann.
Darunter drei große Knöpfe mit Emojis, einer passt in die Lücke.
Nach der richtigen Antwort füllt sich die Lücke, und die ganze Reihe wird vorgelesen.
Themen: Farbkreise, Obst, Tiere, Himmel, Formen. 8 Runden mit Sternen.
```

## Schritt 3: Testen und verbessern

- „Die Reihe hört immer an derselben Stelle auf. Brich sie mal früher, mal später ab.“
- „Die falschen Antworten sollen auch aus dem Muster kommen, sonst ist es zu leicht.“
- „Lies die Reihe am Ende im Rhythmus vor, das hilft beim Mitsprechen.“

## Was technisch drinsteckt

- **Muster als Zahlen:** Intern ist ein Muster nur eine Liste wie 0, 1, 1. Die Zahlen werden dann mit Emojis aus einem Thema belegt. So entstehen aus fünf Mustern und fünf Themen sehr viele Aufgaben.
- **Modulo-Rechnung:** Welches Element an Stelle 7 steht, ergibt sich aus dem Rest beim Teilen durch die Musterlänge. Eine schöne Gelegenheit, mit größeren Kindern über Teilen mit Rest zu sprechen.
- **Gemeinsamer Unterbau:** Sterne und Vorlesen teilt sich das Spiel mit den anderen Spielen auf dieser Seite.

## Ideen zum Weiterbauen

- **Klang-Muster:** Klatschen, stampfen, klatschen, stampfen. Das Kind hört statt zu sehen.
- **Wachsende Muster:** 🔴 🔴🔴 🔴🔴🔴. Der Einstieg in Zahlenfolgen.
- **Fehler finden:** Ein Element passt nicht ins Muster. Welches?

## Worauf ihr achten solltet

- **Laut mitsprechen:** „Rot, blau, rot, blau, …“ Der Rhythmus verrät die Antwort oft schneller als das Hinsehen.
- **Ähnliche Bilder vermeiden:** Zwei fast gleiche Emojis in einem Muster verwirren mehr, als sie fördern.

## Gesprächsimpuls

> Wo findest du Muster in deinem Zimmer, auf deinem Pulli oder im Kalender? Und wie findet eine KI Muster, wenn sie Millionen Bilder anschaut?
