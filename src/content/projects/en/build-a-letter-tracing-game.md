---
title: Build a letter tracing game with AI
description: How the Letter Tracing game was made, and how you can build a game with Claude where children trace letters with their finger in the right writing direction.
pubDate: 2026-12-17
translationKey: build-letter-tracing
age: "3–6 (parents build, child tests)"
duration: "1–2 afternoons"
difficulty: medium
materials:
  - Tablet or laptop with a touchscreen (a mouse works too)
  - Access to Claude (claude.ai)
  - Paper and thick pens for sketching
tags: [Learning game, Claude, Letters, Preschool]
---

In [Letter Tracing](../../games4kids/buchstaben-nachspuren/) your child traces a big letter with their finger.
A green dot shows where to start, arrows show the direction, and each line comes in the right order.
The letter is read aloud too: “A as in apple”. So your child practises **sound, shape and writing direction** at once.

The game is a little trickier than the [Letter Memory](../build-a-letter-memory/), because the computer has to tell
whether the finger is on the right path. That makes it a great example of breaking a problem into small parts.

## Step 1: Take letters apart on paper

Before you open Claude, write big letters on paper together and ask your child:

- **Where do you start?** Almost always at the top.
- **How many lines do you need?** An A has three, an O just one.
- **Which direction?** Top to bottom, left to right.

Add numbers and arrows to the lines. This sketch becomes the blueprint for the game.
It is worth checking how letters are taught at your nursery or future school. The stroke order sometimes differs.

## Step 2: Describe the first version

```text
Build a letter tracing game for children aged 3 to 6 as a single HTML page.
A big capital letter is shown as a wide, light path. Each line has a green
numbered start dot, a dotted centre line and arrows for the direction.
The child traces with a finger. The line only fills in while the finger stays
on the path and moves forward. Shortcuts don't count, lifting the finger is fine.
Then comes the next line. At the end, praise and read aloud, e.g.
“A as in apple!” (Web Speech API, English).
Store each letter as a list of SVG paths in the right order.
Letters and words: A Apple 🍎, B Bear 🐻, C Cat 🐱, ...
```

The last instruction is the key trick: if each letter is stored as a **list of paths**,
you can fix any single letter later without touching the rest of the game.

## Step 3: Test and improve

Watch closely here, because small fingers are imprecise. These requests came up for us:

- “My child barely hits the path. Make the tolerance bigger.”
- “If you start at the top of the A and swipe straight down, it already counts. Only moving forward along the line should count.”
- “The whole page scrolls while drawing.” (Fix: `touch-action: none` on the drawing area.)
- “If you don't start at the start dot, nothing happens. Make the dot bounce briefly.”
- “The S looks odd.” Curves often take two or three attempts. A screenshot with a marking helps Claude a lot.

## Step 4: What's inside, technically

- **Letters as paths:** Each line is an SVG path on a 100 × 120 grid, for example “from (50,10) to (18,110)” for the first line of the A. Arcs and curves work the same way.
- **Sampling the path:** When a letter loads, each path is split into many small points, one unit apart. Each point knows how far it is from the start.
- **Is the finger on the path?** On every finger movement, the game looks among the next few points ahead of the current progress for the closest one. If it is close enough, progress moves forward. Because it only looks a short way ahead, shortcuts don't count, and on the O, where start and end are in the same place, nothing gets mixed up.
- **Drawing without drawing:** The coloured line is the same path again, visible only up to the current length (via `stroke-dasharray`). That is why the trace always looks clean, even when the finger wobbles.
- **Finger, pen and mouse:** Pointer events treat all input the same way.
- **Little sounds:** A short beep after each line comes from the Web Audio API, without any sound file.

## Ideas for building further

- **Lower-case letters and numbers:** Just add new path lists.
- **My name:** The child traces the letters of their name one after another.
- **No help:** A second level where only the start dot is visible.

## Things to watch out for

- **A tablet doesn't replace a pencil:** Tracing on a screen practises shape and direction. The fine motor skills for writing come from a real pencil. Trace a letter on paper after playing.
- **You are the quality control:** Check the stroke order and direction of every letter. AI likes to invent its own variants here.
- **Keep it short:** Three to five letters per round are plenty.

## Conversation starter

> How does the tablet know whether you traced it right? It can't actually see your letter. It only measures how far your finger is from the path.
