---
title: Ein Nachspur-Spiel für Buchstaben mit KI bauen
description: Wie das Spiel „Buchstaben nachspuren“ entstanden ist und wie ihr mit Claude ein Spiel baut, bei dem Kinder Buchstaben mit dem Finger in der richtigen Schreibrichtung nachziehen.
pubDate: 2026-12-17
translationKey: build-letter-tracing
age: "3–6 (Eltern bauen, Kind testet)"
duration: "1–2 Nachmittage"
difficulty: medium
materials:
  - Tablet oder Laptop mit Touchscreen (geht auch mit Maus)
  - Ein Zugang zu Claude (claude.ai)
  - Papier und dicke Stifte zum Vorzeichnen
tags: [Lernspiel, Claude, Buchstaben, Vorschule]
---

Bei [Buchstaben nachspuren](../../games4kids/buchstaben-nachspuren/) zieht euer Kind einen großen Buchstaben mit dem Finger nach.
Ein grüner Punkt zeigt, wo es losgeht, Pfeile zeigen die Richtung, und jeder Strich kommt in der richtigen Reihenfolge dran.
Dazu wird vorgelesen: „A wie Affe“. So übt das Kind **Laut, Form und Schreibrichtung** zugleich.

Das Spiel ist etwas kniffliger als das [Buchstaben-Memory](../buchstaben-memory-bauen/), weil der Computer erkennen muss,
ob der Finger auf dem richtigen Weg ist. Genau daran lässt sich aber schön zeigen, wie man ein Problem in kleine Teile zerlegt.

## Schritt 1: Buchstaben auf Papier zerlegen

Bevor ihr Claude öffnet, schreibt gemeinsam große Buchstaben auf Papier und fragt euer Kind:

- **Wo fängst du an?** Fast immer oben.
- **Wie viele Striche brauchst du?** Ein A hat drei, ein O nur einen.
- **In welche Richtung?** Von oben nach unten, von links nach rechts.

Malt Zahlen und Pfeile an die Striche. Genau diese Skizze ist später die Vorlage für das Spiel.
Schaut auch kurz, wie die Buchstaben in eurem Kindergarten oder der künftigen Schule geschrieben werden. Die Reihenfolge der Striche unterscheidet sich manchmal.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Spiel zum Buchstaben-Nachspuren für Kinder von 3 bis 6 Jahren
als einzelne HTML-Seite. Ein großer Großbuchstabe wird als breiter, heller Weg
gezeigt. Jeder Strich hat einen grünen Startpunkt mit Nummer, eine gepunktete
Mittellinie und Pfeile für die Richtung. Das Kind zieht mit dem Finger nach.
Der Strich färbt sich nur, wenn der Finger auf dem Weg bleibt und vorwärts geht.
Abkürzungen zählen nicht, Absetzen ist erlaubt. Danach kommt der nächste Strich.
Am Ende Lob und Vorlesen, z. B. „A wie Affe!“ (Web Speech API, Deutsch).
Speichere jeden Buchstaben als Liste von SVG-Pfaden in der richtigen Reihenfolge.
Buchstaben und Wörter: A Affe 🐒, B Banane 🍌, D Dino 🦕, ...
```

Der letzte Satz ist der wichtigste Trick: Wenn jeder Buchstabe als **Liste von Pfaden** gespeichert ist,
könnt ihr später jeden Buchstaben einzeln korrigieren, ohne den Rest des Spiels anzufassen.

## Schritt 3: Testen und verbessern

Hier lohnt sich genaues Hinschauen, denn kleine Finger sind ungenau. Bei uns kamen diese Bitten dazu:

- „Mein Kind trifft den Weg kaum. Mach die Toleranz größer.“
- „Wenn man oben beim A anfängt und direkt nach unten wischt, zählt das schon. Nur vorwärts entlang des Strichs darf es weitergehen.“
- „Beim Malen scrollt die ganze Seite mit.“ (Lösung: `touch-action: none` auf der Malfläche.)
- „Wenn man nicht am Startpunkt anfängt, passiert gar nichts. Lass den Startpunkt dann kurz hüpfen.“
- „Das S sieht komisch aus.“ Kurven brauchen oft zwei, drei Anläufe. Ein Bildschirmfoto mit Markierung hilft Claude dabei sehr.

## Schritt 4: Was technisch drinsteckt

- **Buchstaben als Pfade:** Jeder Strich ist ein SVG-Pfad in einem Raster von 100 × 120 Punkten, zum Beispiel „von (50|10) nach (18|110)“ für den ersten Strich des A. Bögen und Kurven gehen genauso.
- **Den Weg abtasten:** Beim Laden wird jeder Pfad in viele kleine Punkte zerlegt, im Abstand von einer Einheit. Jeder Punkt weiß, wie weit er vom Anfang entfernt ist.
- **Ist der Finger auf dem Weg?** Bei jeder Fingerbewegung sucht das Spiel unter den nächsten Punkten vor dem bisherigen Fortschritt den nächstgelegenen. Ist er nah genug, rückt der Fortschritt vor. Weil nur ein kleines Stück nach vorne gesucht wird, zählen Abkürzungen nicht, und beim O, wo Anfang und Ende am selben Ort liegen, gibt es keine Verwechslung.
- **Malen ohne Malen:** Die farbige Linie ist derselbe Pfad noch einmal, aber nur bis zur aktuellen Länge sichtbar (über `stroke-dasharray`). Deshalb sieht die Spur immer sauber aus, auch wenn der Finger wackelt.
- **Finger, Stift und Maus:** Pointer Events behandeln alle Eingaben gleich.
- **Kleine Töne:** Ein kurzer Piepton nach jedem Strich kommt aus der Web Audio API, ohne Sounddatei.

## Ideen zum Weiterbauen

- **Kleinbuchstaben und Zahlen:** Einfach neue Pfadlisten ergänzen.
- **Mein Name:** Das Kind spurt die Buchstaben seines Namens nacheinander nach.
- **Ohne Hilfe:** Eine zweite Stufe, in der nur noch der Startpunkt zu sehen ist.

## Worauf ihr achten solltet

- **Das Tablet ersetzt keinen Stift:** Nachspuren am Bildschirm übt Form und Richtung. Die Feinmotorik für das Schreiben kommt vom echten Stift. Spurt nach dem Spiel einen Buchstaben auf Papier nach.
- **Ihr seid die Qualitätskontrolle:** Prüft Strichfolge und Richtung jedes Buchstabens. KI erfindet hier gern eigene Varianten.
- **Kurz halten:** Drei bis fünf Buchstaben pro Runde reichen.

## Gesprächsimpuls

> Woher weiß das Tablet, ob du richtig gefahren bist? Es sieht deinen Buchstaben ja gar nicht, es misst nur, wie weit dein Finger vom Weg weg ist.
