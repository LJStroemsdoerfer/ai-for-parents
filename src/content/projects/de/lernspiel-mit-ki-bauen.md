---
title: Ein eigenes Lernspiel mit KI bauen
description: Wie die Games4Kids Lernwelt entstanden ist und wie ihr gemeinsam ein 3D-Lernspiel mit Claude baut, ohne selbst programmieren zu können.
pubDate: 2026-12-16
translationKey: build-learning-game
age: "5–10 (mit Eltern)"
duration: "2–3 Nachmittage"
difficulty: medium
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Papier und Stifte für die Ideen eures Kindes
  - Etwas Geduld beim Ausprobieren
tags: [Lernspiel, Claude, Spieleentwicklung]
---

Die [Games4Kids Lernwelt](../../games4kids/lernwelt/) ist eine bunte Klötzchenwelt mit Blocks, Fußball, Vulkan und Weltall.
Man läuft mit seinem Tier herum, findet Fragezeichen und löst Aufgaben zu Rechnen, Buchstaben, räumlichem Denken und Tieren.
Gebaut ist sie komplett im Gespräch mit Claude. Diese Anleitung zeigt, wie ihr so etwas gemeinsam nachbaut.

Das Spannende daran ist nicht nur das fertige Spiel. Euer Kind erlebt, dass es **Ideen beschreiben** kann und eine KI daraus etwas baut,
und dass man das Ergebnis **prüfen, kritisieren und verbessern** muss.

## Schritt 1: Das Spiel auf Papier erfinden

Bevor ihr irgendetwas tippt, malt euer Kind das Spiel. Diese Fragen helfen:

- **Wo spielt es?** Eine Insel, ein Fußballstadion, ein Vulkan, das Weltall?
- **Wer bin ich?** Welches Tier oder welche Figur läuft herum?
- **Was muss ich tun?** Zum Beispiel: Fragezeichen finden, und jedes Fragezeichen ist eine kleine Aufgabe.
- **Was lerne ich dabei?** Rechnen, Buchstaben, Formen, Tiere?
- **Was ist die Belohnung?** Sterne, neue Freunde, eine neue Welt?

Ihr als Eltern übersetzt das danach in eine Beschreibung. Das ist euer „Spieldesign-Dokument“.

## Schritt 2: Die erste Version beschreiben

Öffnet Claude und beschreibt das Spiel so genau wie möglich. Bittet ausdrücklich um eine **einzelne HTML-Datei**, die im Browser läuft.
Claude zeigt sie dann direkt als Artifact an, das ihr sofort ausprobieren könnt.

```text
Baue ein Lernspiel für Kinder von 5 bis 8 Jahren als einzelne HTML-Seite.
Das Kind wählt eine Welt (Blocks, Fußball, Vulkan, Weltall), gibt seinen Namen ein
und wählt ein Tier. Dann läuft es in einer 3D-Klötzchenwelt (Ansicht schräg von oben)
herum. Überall sind Fragezeichen versteckt. Jedes Fragezeichen startet eine Aufgabe
zu Rechnen, Buchstaben, räumlichem Denken oder Tieren. Richtige Antworten geben Sterne.
Große Knöpfe, wenig Text, alle Texte auf Deutsch, Aufgaben werden vorgelesen.
Laufen mit Pfeiltasten, Antippen des Weges oder Steuerkreuz auf dem Tablet.
```

Die erste Version wird nicht perfekt sein. Das ist normal und gehört dazu.

## Schritt 3: Gemeinsam testen und verbessern

Jetzt kommt der beste Teil: Euer Kind spielt, und ihr schreibt auf, was auffällt. Jede Beobachtung wird eine neue Bitte an Claude, zum Beispiel:

- „Die Aufgaben sind zu schwer. Mach drei Stufen und pass die Stufe automatisch an.“
- „Mein Kind kann noch nicht lesen. Lies jede Aufgabe vor und nimm die natürlichste deutsche Stimme.“
- „Wenn man die Seite neu lädt, sind alle Sterne weg.“
- „Die Höhlen sind langweilig. Erzeuge jedes Mal ein neues Labyrinth.“

Kleine Schritte funktionieren besser als eine riesige Liste auf einmal.

## Schritt 4: Was technisch drinsteckt

Für neugierige Eltern und ältere Kinder lohnt ein Blick unter die Haube. Fragt Claude ruhig: „Erklär mir, wie dieser Teil funktioniert.“

- **3D-Grafik mit three.js:** Die Welt besteht aus vielen kleinen Würfeln. Die Pixel-Texturen (Gras, Holz, Wasser) werden im Code gemalt, es gibt keine Bilddateien.
- **Zufällige, aber wiederholbare Welten:** Ein Zufallsgenerator mit festem Startwert sorgt dafür, dass die Insel immer gleich aussieht. Höhlen und Häuser werden als Labyrinth erzeugt.
- **Wegfindung:** Tippt man irgendwo hin, sucht eine Breitensuche den kürzesten Weg dorthin. Das ist ein klassischer Algorithmus, den man Kindern gut mit einem Labyrinth auf Papier erklären kann.
- **Aufgaben-Generator:** Die Aufgaben werden nicht fest gespeichert, sondern jedes Mal neu erzeugt.
- **Mitwachsende Schwierigkeit:** Drei richtige Antworten in Folge heben die Stufe an, zwei falsche senken sie. Eltern können unter „Für Eltern“ die Startstufe und die Themen wählen.
- **Vorlesen:** Die Sprachausgabe des Browsers liest Aufgaben vor. Das Spiel sucht automatisch die natürlichste deutsche Stimme.
- **Speichern ohne Server:** Name, Sterne und Freunde liegen im lokalen Speicher des Browsers. Nichts verlässt das Gerät.

## Schritt 5: Das Spiel teilen

Fertige Artifacts lassen sich auf claude.ai per Link teilen. Wer das Spiel wie hier auf einer eigenen Website zeigen möchte,
lädt die HTML-Datei herunter und legt sie dort ab. Wie das geht, steht in der Bauanleitung
[Eine eigene Website mit KI bauen](../website-mit-ki-bauen/).

Tipp: Lasst Claude externe Schriften und Bibliotheken lokal ablegen. Dann lädt das Spiel nichts von fremden Servern, und ihr braucht keinen Cookie-Banner.

## Worauf ihr achten solltet

- **Kurze Spielzeiten:** Auch ein Lernspiel ist Bildschirmzeit. 15 bis 20 Minuten am Stück reichen.
- **Keine echten Daten:** Ein Spitzname statt des echten Namens genügt.
- **Ihr seid die Qualitätskontrolle:** Prüft die Aufgaben und Antworten. KI macht Fehler, auch beim Rechnen oder bei Tierfakten.

## Gesprächsimpuls

> Wer hat dieses Spiel eigentlich gebaut: du, ich oder die KI? Und was hätte die KI ohne deine Ideen gebaut?
