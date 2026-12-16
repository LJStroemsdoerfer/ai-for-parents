# Design: Steckspiel aus lackiertem Holz

Die Website sieht aus wie eine Formensortierbox aus dem Kinderzimmer. Das passt zum Thema:
Form erkennen und ins richtige Loch stecken ist der älteste Klassifikator, den Kinder kennen, und genau das macht KI.

## Formsystem (verbindlich)

| Rubrik | Form | Lackfarbe | Brett-Farbe |
| --- | --- | --- | --- |
| Gedanken (`blog`) | Kreis | Rot `#e23a2e` | `#b3261c` |
| Bauanleitungen (`projects`) | Quadrat | Grün `#1d9a57` | `#11663a` |
| Games4Kids (`games`) | Dreieck | Gelb `#ffc21a` | `#ffc21a` (Tinte als Text) |
| Über (`about`) | Bogen | Buche `#e3bd8a` | `#e3bd8a` (Tinte als Text) |
| Startseite / Marke | alle drei | – | Kobalt `#1f45b5` |

Zuordnung im Code: `src/lib/shapes.ts`. Formen zeichnet `src/components/Shape.astro`
(`piece` = Klotz, `hole` = Loch, `slot` = Klotz im Loch). Die SVG-Defs (Lackglanz, Lochschatten) stehen einmal in `Base.astro`.

## Farben

- Fläche `#f4f4ef`, Papier `#ffffff`, Tinte `#14183a`, Tinte weich `#464b6b`, Linie `#dcdcd2`.
- Farbe wird flächig eingesetzt: ganze Bretter (Hero, Seitenköpfe, Abschnitte), nicht als verstreute Akzente.
- Text auf Rot/Grün/Kobalt ist weiß, auf Gelb/Buche Tinte.

## Schrift

- Display: **Rubik** 600–800 (wie gesägte Holzbuchstaben), Tracking −0.02 bis −0.035em.
- Text: **Atkinson Hyperlegible Next** 400/700, für Eltern und Leseanfänger gut lesbar.
- Beide selbst gehostet in `src/assets/fonts/` (keine Requests an Google).

## Bauteile

- **Brett** (`.board`, `.board-circle|square|triangle|arch`): großer Radius, Lack mit Holzmaserung (SVG-Rauschen), innere Kanten als Fase.
- **Knopf** (`.btn`): gelber Klotz mit unterer Fase; `.btn-veg` grün, `.btn-fruit` rot, `.btn-ghost` weiß.
- **Eintrag** (`Card.astro`, `.entry`): Zeile statt Kachel, Form links, Titel, Datum, Text, Eckdaten als Holz-Chips (`.chips`).
- **Eckdaten** (`.facts`): unlackierter Buchenklotz.
- **Zitat** in Artikeln: weißer Kasten mit voller Tintenkante (keine Seitenleiste).

## Bewegung

Ein Moment: Auf der Startseite fallen die drei Klötze nacheinander in ihre Löcher. Hover oder Fokus hebt den Klotz heraus.
Ease-out `cubic-bezier(0.16, 1, 0.3, 1)`. Bei `prefers-reduced-motion` steht alles still.

## Nicht tun

Keine Emoji als Icons (nur in Spielinhalten), keine Überschriften-Kicker, keine Kachelraster aus gleich großen Karten,
kein Creme-plus-Serif, keine Verläufe als Schmuck.
