---
title: Ein Zähl-Spiel mit KI bauen
description: Wie das Spiel Mengen & Zahlen funktioniert und wie ihr mit Claude ein Zählspiel baut, das Mengen wie im Zehnerfeld zeigt und laut mitzählt.
pubDate: 2026-12-17
translationKey: build-counting-game
age: "3–6 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Ein Eierkarton (für 10 Eier) und kleine Dinge zum Zählen
tags: [Lernspiel, Claude, Mathe, Vorschule]
---

Bei [Mengen & Zahlen](../../games4kids/mengen-zahlen/) erscheinen ein paar Bilder, zum Beispiel sechs Äpfel, und das Spiel fragt: „Wie viele Äpfel siehst du?“
Euer Kind tippt auf die richtige von drei Zahlen. Wer jedes Bild antippt, hört das Spiel laut mitzählen.

Die Bilder stehen immer in **Fünferreihen**, wie im Zehnerfeld aus der Grundschule. So lernen Kinder nebenbei, kleine Mengen auf einen Blick zu erkennen, ohne zu zählen.

## Schritt 1: Zählen mit dem Eierkarton

Ein Zehner-Eierkarton ist ein perfektes Zehnerfeld: zwei Reihen mit je fünf Mulden.
Legt Nudeln, Murmeln oder Gummibärchen hinein und fragt: „Wie viele sind es?“ Achtet darauf:

- Zählt euer Kind jedes Ding genau einmal? Tippen oder Antippen hilft.
- Erkennt es eine volle Fünferreihe schon ohne Zählen?

Genau diese zwei Dinge soll das Spiel später auch üben.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Zählspiel für Kinder von 3 bis 6 Jahren als einzelne HTML-Seite.
Es erscheinen 1 bis 5 (Stufe 1) oder 1 bis 10 (Stufe 2) gleiche Emojis,
angeordnet in Reihen zu je fünf wie im Zehnerfeld.
Der Browser fragt laut (Web Speech API, Deutsch): „Wie viele Äpfel siehst du?“
Darunter drei große Zahlen-Knöpfe, die falschen liegen nah an der richtigen Zahl.
Tippt das Kind auf ein Emoji, wird es markiert und laut gezählt („eins“, „zwei“, …).
8 Runden mit Sternen. Achte auf Einzahl und Mehrzahl: „Das ist eine Erdbeere“.
```

## Schritt 3: Testen und verbessern

- „Dieselbe Zahl kommt zweimal hintereinander. Verhindere das.“
- „Die falschen Zahlen sind zu weit weg (2 und 9 bei 8), dann muss man nicht zählen. Nimm Nachbarzahlen.“
- „Jedes Bild darf nur einmal gezählt werden, sonst verzählt sich mein Kind.“

## Was technisch drinsteckt

- **Nahe Ablenker:** Die falschen Antworten liegen höchstens zwei neben der richtigen. Raten lohnt sich nicht, zählen schon.
- **Zehnerfeld-Raster:** Ein CSS-Raster mit fünf Spalten sorgt dafür, dass jede Reihe genau fünf Plätze hat.
- **Mitzählen per Tippen:** Jedes Bild merkt sich, ob es schon gezählt wurde, und bekommt eine kleine Nummer.

## Ideen zum Weiterbauen

- **Würfelbilder:** Mengen als Würfelaugen statt in Reihen.
- **Plus eins:** „Es kommt noch ein Apfel dazu. Wie viele sind es jetzt?“
- **Ohne Zählen:** Bilder nur eine Sekunde zeigen, dann verschwinden sie. Das trainiert den Blick.

## Worauf ihr achten solltet

- **Zählen ist mehr als Aufsagen:** Viele Kinder können bis 20 aufsagen, aber noch nicht sicher Dinge zählen. Das Antippen zeigt euch, wo euer Kind steht.
- **Erst bis 5:** Die Stufe „bis 10“ erst, wenn bis 5 sicher klappt.

## Gesprächsimpuls

> Wie viele Finger hast du? Und woher weiß der Computer eigentlich, wie viele Äpfel er gemalt hat?
