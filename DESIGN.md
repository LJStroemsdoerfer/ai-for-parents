# Design: Prisma (Vorschlag, modern und fancy)

Brief des Betreibers (2026-12-16): „Modern, aber auch fancy.“ Bindend aus PRODUCT.md: clean, nicht verspielt, für technisch interessierte Eltern.
Gebaut mit dem Skill Impeccable. Vorgänger: clean mit Liquid Glass (Glas-Navigation und Glasflächen bleiben als Bauteile erhalten).

## Idee

Ein weißer Lichtstrahl trifft ein Glasprisma und kommt als Spektrum heraus. So zerlegt KI Eingaben in Merkmale,
und so zerlegt diese Seite KI für Eltern in drei Bereiche. Licht in Spektralfarben erscheint nur als Strahl, Fächer und Haarlinie.

## Farben

- Galerieweiß `#f7f7f9`, Tinte `#0b0b14`, Bühne (dunkel) `#0b0b14`.
- Spektrum `--spectrum` (Violett → Blau → Cyan → Grün → Gelb → Orange → Rot) für Haarlinien, Footer-Kante, Spiele-Panel-Kante.
- Rubrikfarben (`--sec`, über `<body class="sec-…">` aus dem `section`-Prop von `Base.astro`):
  Gedanken Violett `#6d4aff`, Bauanleitungen Grün `#0f9a6c`, Games4Kids Orange `#f06a0c`. Nur für Hover und Strahlen, Text bleibt Tinte.

## Schrift

- **Unbounded** (breit, modern) für Überschriften, Gewicht 500, Tracking bis −0.035em.
- **Onest** für Text und Eintragstitel, **Fragment Mono** nur für Daten (Datum, Alter, Dauer).
- Alle selbst gehostet in `src/assets/fonts/`.

## Bauteile

- **Lichtbühne** (`PrismStage.astro`): SVG mit Strahl, Prisma, Spektralfächer und drei Strahlen zu HTML-Links.
  Fächer kippt leicht mit dem Zeiger, Hover auf einen Bereich lässt seinen Strahl aufleuchten. Mobil: Grafik oben, Links darunter.
- **Glas** (`.glass`) für Navigation, Knopf, Eckdaten, Hinweise, Spiele-Panel.
- **Listen** (`Card.astro`) statt Kachelraster; Seitenköpfe mit Spektrum-Haarlinie.

## Kanten

Alle Kanten sind scharf (vom Betreiber festgelegt 2026-12-16): kein `border-radius`, auch nicht bei Knöpfen, Navigation, Panels, Fokusring. Linien-Enden eckig.

## Nicht tun

Kein Neon auf Schwarz als Seitengrund (Dunkel nur auf der Bühne), keine Verlaufstexte, keine Emoji-Icons, keine Kicker über Überschriften.
