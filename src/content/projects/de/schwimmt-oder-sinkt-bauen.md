---
title: Ein Schwimmt-oder-sinkt-Spiel mit KI bauen
description: Wie das Spiel Schwimmt oder sinkt? funktioniert und wie ihr mit Claude ein kleines Forscher-Spiel baut. Erst raten, dann sehen, dann in echt ausprobieren.
pubDate: 2026-12-17
translationKey: build-float-or-sink
age: "4–8 (Eltern bauen, Kind forscht)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Eine große Schüssel oder das Waschbecken mit Wasser
  - Dinge aus dem Haushalt (Apfel, Löffel, Korken, Schlüssel, Kerze)
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
tags: [Lernspiel, Claude, Naturwissenschaft, Experiment]
---

Bei [Schwimmt oder sinkt?](../../games4kids/schwimmt-oder-sinkt/) erscheint ein Gegenstand über einem Wasserbecken.
Euer Kind rät: schwimmt er oder sinkt er? Dann fällt er ins Wasser, und das Spiel erklärt in einem Satz, warum.

Das ist die kleinste Form von Naturwissenschaft: **Vermutung, Experiment, Erklärung.** Falsch raten ist dabei ausdrücklich erwünscht. An Überraschungen wie der schwimmenden Kerze oder dem sinkenden Ei erinnert man sich.

## Schritt 1: Erst in echt

Füllt eine Schüssel mit Wasser und sammelt zehn Dinge. Vor jedem Wurf wird geraten und auf einer Liste mit zwei Spalten abgehakt.
Ein paar Dinge, die fast immer überraschen:

- **Apfel** schwimmt, obwohl er schwer wirkt.
- **Orange** schwimmt mit Schale und sinkt ohne.
- **Kerze** schwimmt, weil Wachs etwas leichter ist als Wasser.
- **Frisches Ei** sinkt. Mit viel Salz im Wasser schwimmt es.

Eure Liste mit Ergebnissen ist die Grundlage für das Spiel.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Forscher-Spiel für Kinder von 4 bis 8 Jahren als einzelne HTML-Seite.
Über einem gezeichneten Wasserbecken schwebt ein Emoji, z. B. 🍎.
Der Browser fragt (Web Speech API, Deutsch): „Was meinst du: Schwimmt der Apfel, oder sinkt er?“
Zwei große Knöpfe: 🛟 schwimmt und ⚓ sinkt.
Nach der Antwort fällt der Gegenstand animiert ins Wasser und bleibt oben oder sinkt auf den Boden.
Dann ein Satz: „Gut geraten! Der Apfel schwimmt. Im Apfel ist ganz viel Luft versteckt.“
oder „Überraschung! …“. Danach ein Knopf „Weiter“. 8 Runden.
Hier unsere Gegenstände mit Ergebnis und Erklärung: ...
```

## Schritt 3: Testen und verbessern

- „Warte mit der nächsten Runde, bis wir ‚Weiter‘ drücken. Wir wollen über die Erklärung reden.“
- „Der schwimmende Gegenstand soll leicht schaukeln.“
- „Sag nicht ‚falsch‘, sondern ‚Überraschung!‘.“
- „Die Erklärungen sind zu lang. Höchstens zwei kurze Sätze.“

## Was technisch drinsteckt

- **Die Erklärung kommt von euch:** Ob etwas schwimmt, steht als fester Wert in den Daten. Das Spiel simuliert keine Physik.
- **Animation mit CSS:** Der Gegenstand fällt mit einem CSS-Übergang ins Wasser, das Schaukeln ist eine kleine Endlos-Animation. Wer im Betriebssystem „Bewegung reduzieren“ eingestellt hat, sieht nur das Ergebnis.
- **Gemeinsamer Unterbau:** Sterne und Vorlesen teilt sich das Spiel mit den anderen Spielen auf dieser Seite. Hier zählt aber jede Antwort, nochmal raten gibt es nicht.

## Ideen zum Weiterbauen

- **Eure Gegenstände:** Fotografiert die Dinge aus eurem echten Experiment und baut sie ein.
- **Salzwasser-Modus:** Ein Schalter, der das Wasser salzig macht. Plötzlich schwimmt das Ei.
- **Knete-Boot:** Eine Knetkugel sinkt, als Schüsselchen geformt schwimmt sie. Fragt Claude, wie man das im Spiel zeigen kann.

## Worauf ihr achten solltet

- **Prüft die Fakten:** KI-Erklärungen klingen sicher, sind aber nicht immer richtig. Eine Kartoffel kann je nach Sorte schwimmen. Was ihr nicht selbst ausprobiert habt, bleibt besser draußen.
- **Ohne Aufsicht kein Wasser:** Das echte Experiment immer gemeinsam.

## Gesprächsimpuls

> Hat das Spiel recht gehabt, als ihr es in echt ausprobiert habt? Und woher „weiß“ ein Computer überhaupt, was schwimmt?
