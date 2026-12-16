---
title: Eine eigene Website mit KI bauen
description: Wie diese Website entstanden ist. Schritt für Schritt von der Idee über den Code bis zur kostenlosen Veröffentlichung auf GitHub Pages, gebaut mit Claude.
pubDate: 2026-12-16
translationKey: build-website-with-ai
age: "10+ (oder Eltern allein)"
duration: "1 Abend für die erste Version"
difficulty: medium
materials:
  - Laptop mit Browser
  - Ein Zugang zu Claude mit Claude Code (claude.ai/code)
  - Ein kostenloses GitHub-Konto
  - Optional eine eigene Domain
tags: [Website, Claude Code, GitHub Pages]
---

Diese Website ist an einem Nachmittag entstanden, im Gespräch mit Claude. Ich habe beschrieben, was ich will, Claude hat den Code geschrieben,
und ich habe Feedback gegeben. Diese Anleitung zeigt den Weg, damit ihr eure eigene Seite bauen könnt: einen Familienblog,
eine Seite für den Sportverein oder ein Portfolio für die Bastelprojekte eurer Kinder.

## Schritt 1: Klären, was die Seite können soll

Schreibt in ein paar Sätzen auf, was ihr wollt. Für diese Seite war das ungefähr:

```text
Ich will eine Website "AI for Parents" bauen. Sie soll zweisprachig sein
(Deutsch als Standard, dazu Englisch). Drei Bereiche: Artikel über Parenting
in Zeiten von KI, Bauanleitungen für KI-Projekte mit Kindern und Lernspiele.
Baue bitte ein Gerüst, das wir gemeinsam weiterentwickeln.
```

Mehr braucht es zum Start nicht. Details klärt ihr später.

## Schritt 2: Ein Repository auf GitHub anlegen

Ein Repository ist ein Ordner für euren Code, in dem jede Änderung gespeichert wird. So könnt ihr jederzeit zu einer älteren Version zurück.

1. Auf [github.com](https://github.com) ein kostenloses Konto anlegen.
2. Ein neues, leeres Repository anlegen, zum Beispiel `meine-website`.
3. In [Claude Code](https://claude.ai/code) das Repository verbinden. Claude kann dann Code schreiben, testen und in das Repository hochladen.

## Schritt 3: Das Gerüst bauen lassen

Gebt Claude eure Beschreibung aus Schritt 1. Für diese Seite hat Claude [Astro](https://astro.build) gewählt, ein Werkzeug für schnelle, statische Websites:

- **Statisch** heißt: Die Seite besteht nur aus fertigen HTML-Dateien. Es gibt keinen Server und keine Datenbank, die gewartet werden müssten.
- **Inhalte als Markdown:** Jeder Artikel und jede Bauanleitung ist eine einfache Textdatei. Neue Inhalte anlegen ist so leicht wie eine Notiz schreiben.
- **Zwei Sprachen:** Deutsche Seiten liegen unter `/`, englische unter `/en/`. Ein Knopf oben rechts wechselt zur Übersetzung derselben Seite.

Lasst euch von Claude erklären, wo was liegt. Eine gute Frage ist: „Wie lege ich einen neuen Artikel an?“

## Schritt 4: Anschauen, Feedback geben, wiederholen

Claude kann die Seite selbst bauen und Screenshots machen, um zu prüfen, ob alles funktioniert. Ihr gebt Feedback in normaler Sprache:

- „Die Farben sollen wärmer und freundlicher sein.“
- „Bau ein erstes kleines Lernspiel ein.“
- „Binde mein Spiel aus diesem Artifact ein.“

Jede Änderung landet als eigener Schritt im Repository. Wenn etwas nicht gefällt, lässt es sich rückgängig machen.

## Schritt 5: Kostenlos veröffentlichen mit GitHub Pages

GitHub Pages veröffentlicht statische Websites kostenlos direkt aus dem Repository.

1. Bittet Claude: „Richte das Deployment über GitHub Pages ein.“ Claude legt dafür einen Workflow an (eine Datei unter `.github/workflows/`), der die Seite bei jeder Änderung baut und veröffentlicht.
2. Im Repository unter **Settings → Pages → Build and deployment** bei „Source“ **GitHub Actions** auswählen. Diesen Schritt müsst ihr selbst machen.
3. Nach ein bis zwei Minuten ist die Seite unter `https://<euer-name>.github.io/<repository>/` erreichbar.

Ab jetzt gilt: Jede Änderung, die Claude in den Hauptzweig (`main`) schreibt, ist kurz danach live.

Mit einer eigenen Domain tragt ihr sie unter **Settings → Pages → Custom domain** ein und setzt beim Domain-Anbieter die DNS-Einträge, die GitHub anzeigt.

## Schritt 6: Impressum und Datenschutz

Wer in Deutschland eine Website veröffentlicht, braucht meist ein **Impressum** und eine **Datenschutzerklärung**, auch als Privatperson,
sobald die Seite nicht rein privat für Familie und Freunde ist. Claude kann beides entwerfen, wenn ihr eure Angaben nennt.
Weniger Technik bedeutet auch weniger Datenschutzaufwand. Diese Seite nutzt keine Cookies, kein Tracking und keine Schriften von Google.
Deshalb braucht sie auch keinen Cookie-Banner. Bei Unsicherheit lohnt ein Blick von jemandem mit juristischem Hintergrund.

## Was ihr dabei lernt

- **Beschreiben ist eine Fähigkeit:** Je klarer ihr formuliert, desto besser das Ergebnis.
- **Prüfen bleibt eure Aufgabe:** Klickt alles durch, lest die Texte und stellt Rückfragen. KI arbeitet schnell, macht aber auch Fehler.
- **Ihr behaltet die Kontrolle:** Der Code liegt in eurem eigenen Repository. Ihr seid nicht an eine Plattform gebunden.

## Gesprächsimpuls

> Wenn eine KI in einer Stunde eine Website bauen kann: Was macht dann eine gute Website aus? Die Technik oder das, was drinsteht?
