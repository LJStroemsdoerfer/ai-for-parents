---
title: Ein Silben-Klatsch-Spiel mit KI bauen
description: Wie das Spiel Silben klatschen funktioniert und wie ihr mit Claude ein Spiel baut, bei dem euer Kind Wörter in Silben zerlegt, mit Händen und Füßen.
pubDate: 2026-12-17
translationKey: build-syllable-clapping
age: "4–6 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Zwei Hände zum Klatschen
tags: [Lernspiel, Claude, Sprache, Vorschule]
---

Bei [Silben klatschen](../../games4kids/silben-klatschen/) hört euer Kind ein Wort, zum Beispiel „Banane“, klatscht mit und tippt an, wie oft es geklatscht hat.
Danach zeigt das Spiel das Wort bunt in Silben: **Ba · na · ne**.

Silben klatschen kennen viele Kinder aus der Kita. Es gehört zur **phonologischen Bewusstheit**, also der Fähigkeit, auf den Klang von Sprache statt auf ihre Bedeutung zu achten.

## Schritt 1: Erst richtig klatschen

Klatscht zusammen eure Namen, dann Dinge aus der Küche: „Löf-fel“, „Tas-se“, „Kühl-schrank“.
Probiert auch Stampfen oder Hüpfen. Achtet dabei auf zwei Dinge:

- Jede Silbe hat einen Vokal in der Mitte. Das hilft euch beim Prüfen.
- Kinder unter vier zerlegen oft noch willkürlich. Das ist normal.

Sammelt 15 bis 20 Wörter mit ein bis vier Silben und einem passenden Emoji.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Lernspiel für Kinder von 4 bis 6 Jahren als einzelne HTML-Seite.
Ein großes Emoji erscheint, darunter das Wort, und der Browser sagt (Web Speech API, Deutsch):
„Klatsch mit: Banane. Wie oft hast du geklatscht?“
Darunter vier große Knöpfe mit 1, 2, 3 und 4 Klatsch-Händen 👏.
Nach der richtigen Antwort wird das Wort in bunten Silben gezeigt (Ba · na · ne)
und Silbe für Silbe vorgesprochen. 8 Runden mit Sternen.
Hier sind unsere Wörter, Silben mit Bindestrich: Ba-na-ne 🍌, Au-to 🚗, Hund 🐶, ...
```

## Schritt 3: Testen und verbessern

- „Füge einen Schnecken-Knopf hinzu, der das Wort ganz langsam in Silben spricht.“
- „Die Silben klingen zusammengezogen. Trenn sie mit Kommas, dann macht die Stimme Pausen.“
- „Bei einer falschen Antwort soll das Spiel ermutigen, nochmal langsam mitzuklatschen.“
- „Zeig die Klatsch-Hände groß genug, dass man sie auf dem Handy gut trifft.“

## Was technisch drinsteckt

- **Silben stehen in den Daten:** Die Trennung gibt ihr vor („Ba-na-ne“), das Spiel rechnet nicht selbst. Automatische Silbentrennung ist im Deutschen überraschend schwierig, und hier zählt, dass es stimmt.
- **Pausen per Komma:** Die Sprachausgabe macht an Kommas kleine Pausen. Aus „ba, na, ne“ wird so ein Klatsch-Rhythmus.
- **Gemeinsamer Unterbau:** Sterne, Vorlesen und „Nochmal versuchen“ teilt sich das Spiel mit den anderen Spielen auf dieser Seite.

## Ideen zum Weiterbauen

- **Silben-Roboter:** Das Kind tippt pro Silbe auf eine Trommel, statt die Zahl auszuwählen.
- **Silben-Puzzle:** Silben eines Wortes durcheinander, das Kind legt sie in die richtige Reihenfolge.
- **Lange Wörter:** Ab fünf Silben wird es lustig: „Ma-ri-en-kä-fer“.

## Worauf ihr achten solltet

- **Körper vor Bildschirm:** Der Bildschirm ist nur die Kontrolle. Das Klatschen selbst ist die Übung.
- **Prüft die Trennung:** Bittet Claude, die Silben zu trennen, und klatscht jedes Wort einmal nach. Bei Wörtern wie „Teddybär“ gibt es manchmal mehrere Meinungen.

## Gesprächsimpuls

> Welches ist das längste Wort, das du klatschen kannst? Kann ein Computer eigentlich klatschen?
