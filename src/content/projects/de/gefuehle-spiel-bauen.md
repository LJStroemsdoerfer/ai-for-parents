---
title: Ein Gefühle-Spiel mit KI bauen
description: Wie das Spiel Gefühle erkennen funktioniert und wie ihr mit Claude ein Spiel baut, das Gesichter und Alltagssituationen den fünf Grundgefühlen zuordnet. Mit der Frage, ob KI Gefühle hat.
pubDate: 2026-12-17
translationKey: build-feelings-game
age: "3–7 (Eltern bauen, Kind testet)"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
  - Ein Spiegel
tags: [Lernspiel, Claude, Gefühle, Sozial-emotional]
---

Bei [Gefühle erkennen](../../games4kids/gefuehle-erkennen/) gibt es zwei Stufen.
Bei den **Gesichtern** erscheint ein Emoji-Gesicht, und euer Kind wählt: fröhlich, traurig, wütend, ängstlich oder überrascht?
Bei den **Situationen** wird eine kleine Geschichte vorgelesen („Dein Eis fällt auf den Boden.“), und die Frage lautet: Wie würdest du dich fühlen?

Gefühle benennen zu können hilft Kindern, mit ihnen umzugehen. Und es führt direkt zu einer der spannendsten Fragen über KI: Kann eine Maschine Gefühle erkennen, oder sogar haben?

## Schritt 1: Gesichter vor dem Spiegel

Stellt euch zusammen vor einen Spiegel und macht die fünf Gesichter nach. Was machen Augen, Augenbrauen und Mund?
Dann erzählt euch Situationen aus dem echten Leben. Ihr werdet merken:

- Bei Gesichtern gibt es meist eine klare Antwort.
- Bei Situationen nicht immer. Beim geplatzten Luftballon ist ein Kind überrascht, ein anderes erschrocken, ein drittes traurig.

Diese Beobachtung ist wichtig für den Bauplan: Das Spiel darf bei Situationen nicht einfach „falsch“ sagen.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Gefühle-Spiel für Kinder von 3 bis 7 Jahren als einzelne HTML-Seite.
Fünf Gefühle: fröhlich 😀, traurig 😢, wütend 😠, ängstlich 😨, überrascht 😮.
Stufe „Gesichter“: Ein anderes Emoji-Gesicht erscheint (z. B. 😭), das Kind wählt aus drei Gefühlen.
Stufe „Situationen“: Eine kurze Geschichte wird vorgelesen (Web Speech API, Deutsch).
Jede Situation hat ein erwartetes Gefühl und Gefühle, die auch passen.
Passt die Antwort auch, sag: „Das kann gut sein! Viele wären hier auch …“
Bei der erwarteten Antwort nenne einen kurzen Tipp, z. B. „Tief durchatmen hilft.“
8 Runden mit Sternen. Hier unsere Situationen: ...
```

## Schritt 3: Testen und verbessern

- „Lies die drei Gefühle bei der Frage mit vor.“
- „Zeig im Gesichter-Modus nie genau dasselbe Emoji wie auf dem Knopf, sonst ist es nur Bilder-Vergleichen.“
- „Bei falschen Antworten im Gesichter-Modus: ‚Schau nochmal genau auf Augen und Mund.‘“

## Was technisch drinsteckt

- **Mehr als eine richtige Antwort:** Jede Situation hat eine Liste von Gefühlen, die auch passen. So kann das Spiel unterscheiden zwischen „genau“, „kann auch sein“ und „eher nicht“.
- **Varianten statt Kopie:** Für jedes Gefühl gibt es mehrere Gesichter. Das Kind muss das Gefühl erkennen, nicht das Bild.
- **Gemeinsamer Unterbau:** Sterne, Vorlesen und „Nochmal versuchen“ teilt sich das Spiel mit den anderen Spielen auf dieser Seite.

## Ideen zum Weiterbauen

- **Eigene Fotos:** Fotografiert eure eigenen Gesichter für die fünf Gefühle.
- **Gefühls-Barometer:** Wie stark ist das Gefühl, ein bisschen oder ganz doll?
- **Was hilft?** Nach dem Gefühl die Frage, was jetzt guttun würde.

## Worauf ihr achten solltet

- **Kein Gefühl ist falsch:** Erklärt eurem Kind, dass das Spiel bei Situationen nur sagt, was *viele* fühlen würden.
- **Emojis sind Übertreibungen:** Echte Gesichter sind leiser. Der Spiegel ist die bessere Übung, das Spiel die Erinnerung daran.

## Gesprächsimpuls

> Eine KI kann erkennen, ob ein Gesicht lacht. Aber ist sie dann selbst froh? Was glaubst du, woher sie weiß, wie ein trauriges Gesicht aussieht?
