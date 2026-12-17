---
title: Einen Sortier-Roboter mit KI bauen
description: Wie der Sortier-Roboter funktioniert und wie ihr mit Claude ein Spiel baut, das zeigt, wie KI aus Beispielen lernt. Mit einer Variante ganz ohne Bildschirm.
pubDate: 2026-12-17
translationKey: build-sorting-robot
age: "5–9"
duration: "1 Nachmittag"
difficulty: easy
materials:
  - Echtes Obst und Gemüse aus der Küche
  - Papier und Stifte
  - Laptop oder Tablet mit aktuellem Browser
  - Ein Zugang zu Claude (claude.ai)
tags: [Lernspiel, Claude, Maschinelles Lernen, Einstieg]
---

Beim [Sortier-Roboter](../../games4kids/sortier-roboter/) bringt euer Kind einem Roboter bei, Obst und Gemüse zu unterscheiden.
Erst sortiert das Kind acht Beispiele, dann rät der Roboter bei Dingen, die er noch nie gesehen hat.
Wer absichtlich falsch trainiert, bekommt einen Roboter, der falsch rät.

Das ist der Kern von maschinellem Lernen in fünf Minuten: **KI lernt aus Beispielen und ist nur so gut wie diese Beispiele.**
In dieser Anleitung spielt ihr das erst ohne Bildschirm durch und baut es dann mit Claude nach.

## Schritt 1: Selbst Roboter spielen

Legt Obst und Gemüse auf den Tisch. Euer Kind ist der Roboter und darf nur drei Fragen stellen:

1. **Schmeckt es süß?**
2. **Wächst es an einem Baum oder Strauch?**
3. **Hat es Kerne oder einen Stein?**

Malt für jedes Teil eine kleine Karte mit drei Kästchen (ja, nein, ein bisschen) und dem Wort „Obst“ oder „Gemüse“.
Dann kommt etwas Neues auf den Tisch, zum Beispiel eine Birne. Euer Kind beantwortet die drei Fragen und sucht die **Karte, die am ähnlichsten ist**.
Steht dort „Obst“, rät es „Obst“.

Genau so arbeitet der Roboter im Spiel. Das Verfahren heißt „nächster Nachbar“ und ist eines der ältesten in der KI.

## Schritt 2: Die erste Version beschreiben

```text
Baue ein Spiel für Kinder von 5 bis 9 Jahren als einzelne HTML-Seite,
das zeigt, wie KI aus Beispielen lernt.
Phase 1: Das Kind sieht nacheinander 8 Dinge (Emoji und Name), z. B. Apfel,
Karotte, Banane, Brokkoli, und tippt auf „Obst“ oder „Gemüse“.
Phase 2: Ein Roboter rät bei 6 neuen Dingen. Jedes Ding hat drei Merkmale:
süß, wächst an Baum oder Strauch, hat Kerne (je 0, 0,5 oder 1).
Der Roboter sucht das ähnlichste Trainingsbeispiel (nächster Nachbar) und
übernimmt dessen Antwort. Zeig zu jedem Tipp an, woran er ihn erinnert hat
und ob er richtig lag. Am Ende: wie viele richtig. Große Knöpfe, wenig Text.
```

## Schritt 3: Testen und kaputt machen

Spielt einmal ehrlich und einmal absichtlich falsch. Fragt danach:

- „Warum hat der Roboter die Kirsche für Gemüse gehalten?“ (Weil er an den Apfel erinnert wurde, den ihr als Gemüse sortiert habt.)
- „Was passiert, wenn wir nur Obst zeigen?“ Bittet Claude, das als Modus einzubauen.
- „Woran erkennt der Roboter eigentlich die Dinge?“ Nicht am Bild! Nur an den drei Zahlen. Das überrascht viele Kinder.

Mögliche Verbesserungen für Claude:

- „Zeig die drei Merkmale jedes Dings als kleine Symbole an, damit man sieht, was der Roboter sieht.“
- „Lass das Kind ein eigenes Merkmal erfinden, z. B. ‚ist rot‘.“
- „Mach eine Tomate dazu.“ Biologisch ist sie eine Frucht, in der Küche Gemüse. Eine schöne Diskussion darüber, wer eigentlich festlegt, was richtig ist.

## Schritt 4: Was technisch drinsteckt

- **Merkmale als Zahlen:** Jedes Ding ist für den Roboter nur eine Liste aus drei Zahlen, zum Beispiel Apfel = [1, 1, 1], Karotte = [0,5, 0, 0].
- **Ähnlichkeit als Abstand:** Der Roboter rechnet aus, wie weit zwei Listen voneinander entfernt sind (die Unterschiede werden quadriert und addiert). Das kleinste Ergebnis gewinnt.
- **Training ist Merken:** Beim nächsten Nachbarn wird nichts „gelernt“ im engeren Sinn, der Roboter merkt sich einfach alle Beispiele. Moderne KI arbeitet anders, aber das Grundprinzip „aus Beispielen verallgemeinern“ ist dasselbe.
- **Alles im Browser:** Kein Server, keine Daten, die irgendwohin gehen.

## Worauf ihr achten solltet

- **Erst ohne, dann mit Bildschirm:** Die Variante am Küchentisch bleibt länger hängen als das Spiel. Das Spiel ist die Bestätigung.
- **Fehler sind das Lernziel:** Ein Roboter, der falsch rät, ist kein Misserfolg, sondern der spannendste Moment.

## Gesprächsimpuls

> Wenn ein Roboter nur das weiß, was wir ihm zeigen: Was würde eine KI über die Welt denken, die nur Bilder aus unserer Küche gesehen hat?
