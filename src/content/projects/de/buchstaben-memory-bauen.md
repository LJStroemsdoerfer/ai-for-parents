---
title: Ein Buchstaben-Memory mit KI bauen
description: Wie das Buchstaben-Memory entstanden ist und wie ihr in einem Nachmittag euer eigenes Memory mit Sprachausgabe baut, mit euren Lieblingswörtern.
pubDate: 2026-12-17
translationKey: build-letter-memory
age: "3–6 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Eine Liste mit Lieblingswörtern eures Kindes
tags: [Lernspiel, Claude, Buchstaben, Vorschule]
---

Das [Buchstaben-Memory](../../games4kids/buchstaben-memory/) ist ein klassisches Memory mit einem Dreh:
Ein Paar besteht aus einem **Buchstaben** und einem **Bild**, zum Beispiel „B“ und eine Banane.
Jede Karte wird beim Aufdecken vorgelesen, deshalb funktioniert es schon mit Kindern, die noch nicht lesen können.

Es ist das einfachste Spiel auf dieser Seite und ein guter erster Versuch, wenn ihr noch nie etwas mit KI gebaut habt.
Euer Kind ist dabei nicht Programmierer, sondern **Ideengeber und Testspieler**.

## Schritt 1: Die Wörter sammeln

Setzt euch zusammen und sammelt Wörter, die euer Kind mag: Tiere, Essen, Fahrzeuge, Namen aus der Familie.
Sprecht jedes Wort langsam aus und hört gemeinsam auf den ersten Laut. Dabei merkt ihr schnell, dass nicht jedes Wort taugt:

- **Gut:** „Mmmaus“, „Sssonne“, „Fffisch“. Der erste Laut ist lang und deutlich.
- **Schwierig:** „Schaf“ (das „Sch“ ist kein S), „Vogel“ (klingt wie F), „Eule“ (klingt wie „Oi“).

Diese Sortierarbeit ist schon die erste Lerneinheit. Am Ende habt ihr pro Buchstabe ein Wort und ein passendes Emoji.

## Schritt 2: Die erste Version beschreiben

Öffnet Claude und beschreibt das Spiel. Bittet um eine **einzelne HTML-Datei**, dann seht ihr das Ergebnis sofort als Artifact.

```text
Baue ein Memory-Spiel für Kinder von 3 bis 6 Jahren als einzelne HTML-Seite.
Ein Paar besteht aus einer Buchstabenkarte (großes A, darunter klein a)
und einer Bildkarte (Emoji und Wort, z. B. 🐒 Affe).
Wenn eine Karte aufgedeckt wird, liest der Browser sie vor (Web Speech API, Deutsch).
Bei einem Paar sagt er zum Beispiel „A wie Affe!“.
Das Kind kann 3, 4, 6 oder 8 Paare wählen. Große Karten, wenig Text,
gut mit dem Finger auf dem Tablet bedienbar. Hier sind unsere Wörter:
A Affe 🐒, B Banane 🍌, D Dino 🦕, ...
```

## Schritt 3: Testen und verbessern

Lasst euer Kind spielen und schaut nur zu. Jede Beobachtung wird eine kurze Bitte an Claude. Bei uns waren das zum Beispiel:

- „Die Karten drehen sich zu schnell wieder um. Lass sie 1,5 Sekunden offen.“
- „Die Stimme klingt wie ein Roboter. Nimm die beste deutsche Stimme, die der Browser hat, und sprich etwas langsamer.“
- „Man kann während des Umdrehens schon die nächste Karte anklicken. Sperr das kurz.“
- „Am Ende soll man alle gefundenen Bilder nochmal sehen.“

Kleine Schritte funktionieren besser als eine lange Liste auf einmal.

## Schritt 4: Was technisch drinsteckt

- **Mischen:** Die Karten werden mit dem Fisher-Yates-Verfahren gemischt. Das ist eine faire Methode, bei der jede Reihenfolge gleich wahrscheinlich ist. Fragt Claude ruhig, wie das funktioniert, und probiert es mit echten Spielkarten aus.
- **Umdreh-Effekt:** Jede Karte hat Vorder- und Rückseite übereinander, eine CSS-Drehung um 180 Grad zeigt die andere Seite.
- **Vorlesen ohne Server:** Die Sprachausgabe ist im Browser eingebaut (Web Speech API). Es werden keine Daten verschickt, und es braucht keinen Account.
- **Barrierefreiheit:** Jede Karte ist ein echter Knopf mit Beschriftung, so funktioniert das Spiel auch mit Tastatur und Bildschirmleser.

## Ideen zum Weiterbauen

- **Familien-Memory:** Statt Emojis eigene Fotos: „O wie Oma“, „P wie Papa“.
- **Groß und klein:** Paare aus „A“ und „a“ statt Buchstabe und Bild.
- **Reime:** Paare aus Maus und Haus, Hund und Mund.

## Worauf ihr achten solltet

- **Laut vor Buchstabenname:** Sprecht beim Spielen den Laut mit („Mmm wie Maus“). Das hilft beim späteren Lesenlernen mehr als „Em“.
- **Ihr seid die Qualitätskontrolle:** Prüft jedes Wort-Bild-Paar. KI wählt manchmal Wörter, deren Anlaut nicht passt.
- **Kurze Runden:** Drei bis vier Paare reichen am Anfang völlig.

## Gesprächsimpuls

> Welches Wort würdest du für deinen eigenen Anfangsbuchstaben nehmen? Und woher weiß der Computer eigentlich, wie man es ausspricht?
