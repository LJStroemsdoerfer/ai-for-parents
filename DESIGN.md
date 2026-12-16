# Design: clean mit Liquid Glass

Vom Betreiber festgelegt (2026-12-16): cleane Website, gern mit Liquid-Glass-Optik, für technisch interessierte Eltern.
Nicht verspielt. Die erste Richtung („Steckspiel aus Holz“) wurde verworfen.

## Prinzip

Ruhiger, heller Grund mit wenigen weichen Farbfeldern (Blau, Violett, Türkis), die hinter allem liegen (`.backdrop` in `Base.astro`).
Glas (`.glass`) nur für Elemente, die über dem Inhalt schweben: Navigationsleiste, Bereichs-Dock auf der Startseite,
Spiele-Panel, Eckdaten einer Bauanleitung, Hinweise, Spielrahmen, Zweitknopf. Text steht nie auf Glas über unruhigem Grund.

## Tokens (in `src/styles/global.css`)

- Grund `#f4f6f9`, Tinte `#0f172a`, Tinte weich `#475066`, Tinte leise `#5f687c`, Linie `rgb(15 23 42 / .1)`.
- Akzent Blau `#2f5bea` (Links, Hover). Kein zweiter Akzent in der UI.
- Glas: `rgb(255 255 255 / .42)`, `backdrop-filter: blur(24px) saturate(180%)`, 1px Kante `rgb(255 255 255 / .75)`,
  Lichtkante oben (inset), weicher Schatten. Ein Glanzlicht folgt dem Zeiger (`--mx`/`--my`, Skript in `Base.astro`).
- Radien: 22px Flächen, 14px kleine Flächen, Pillen für Knöpfe und Navigation.

## Schrift

- **Onest** (400–700) für alles, Überschriften 600 mit engem Tracking (bis −0.04em).
- **Fragment Mono** nur für Daten: Datum, Alter, Dauer, Anzahl, Sprachumschalter.
- Selbst gehostet in `src/assets/fonts/`.

## Bauteile

- Knöpfe: `.btn` dunkle Pille; `.btn.btn-glass.glass` Glas-Pille. Im Spiel `.btn-fruit` / `.btn-veg`.
- Listen statt Kachelraster: `Card.astro` rendert eine Zeile mit Titel, Text, Mono-Datenzeile und Pfeil.
- Seitenköpfe ohne Kasten: große Überschrift, Lead, Datenzeile.

## Nicht tun

Keine Emoji als Icons (nur im Spielinhalt), keine Überschriften-Kicker, keine verspielten Formen, kein Glas über Fließtext,
keine Verlaufstexte.
