---
title: Build a pattern game with AI
description: How Continue the Pattern works, and how you can build a game with Claude in which your child finds rules in sequences, the basis of maths, coding and AI.
pubDate: 2026-12-17
translationKey: build-pattern-game
age: "4–7 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - Coloured bricks, beads or cutlery
tags: [Learning game, Claude, Maths, Logic]
---

In [Continue the Pattern](../../games4kids/muster-fortsetzen/) your child sees a row like 🔴 🔵 🔴 🔵 🔴 and a gap.
The question: “What comes next?” On the “tricky” level the patterns get longer, for example 🐶 🐱 🐱 🐶 🐱 🐱.

Spotting a pattern means finding a **rule** that repeats. That is the basis of maths and coding. And it is exactly what AI does: it looks for patterns in huge amounts of data.

## Step 1: Lay out patterns

Build a row of bricks: red, blue, red, blue. Your child continues it. Then swap: your child makes a pattern and you continue it.
You will see that patterns differ in difficulty:

- **AB:** red, blue, red, blue. Fine for most four-year-olds.
- **AAB:** red, red, blue. A bit harder.
- **ABC** and **AABB:** tricky, more for five and up.

These levels are almost the blueprint for the game.

## Step 2: Describe the first version

```text
Build a pattern game for children aged 4 to 7 as a single HTML page.
A row of emojis appears that follows a pattern, ending with a gap marked “?”.
Easy patterns: AB and AAB. Tricky patterns: ABB, ABC and AABB.
Show the pattern in full at least twice so the rule can be spotted.
Below are three big emoji buttons, one fits the gap.
After the right answer the gap fills and the whole row is read aloud.
Themes: colour dots, fruit, animals, sky, shapes. 8 rounds with stars.
```

## Step 3: Test and improve

- “The row always stops at the same point. Cut it off sometimes earlier, sometimes later.”
- “The wrong answers should also come from the pattern, otherwise it is too easy.”
- “Read the row out in rhythm at the end, it helps to say it along.”

## What's under the hood

- **Patterns as numbers:** Internally a pattern is just a list like 0, 1, 1. The numbers are then filled with emojis from a theme. Five patterns and five themes make a lot of different puzzles.
- **Modulo:** Which item sits at position 7 comes from the remainder when dividing by the pattern length. A nice chance to talk about remainders with older children.
- **Shared base:** Stars and read-aloud are shared with the other games on this site.

## Ideas to build on

- **Sound patterns:** clap, stomp, clap, stomp. The child listens instead of looking.
- **Growing patterns:** 🔴 🔴🔴 🔴🔴🔴. The first step into number sequences.
- **Spot the mistake:** One item does not fit the pattern. Which one?

## Things to watch out for

- **Say it out loud:** “Red, blue, red, blue, …” The rhythm often gives the answer away faster than looking.
- **Avoid look-alikes:** Two nearly identical emojis in one pattern confuse more than they teach.

## Conversation starter

> Where can you find patterns in your room, on your jumper or in the calendar? And how does an AI find patterns when it looks at millions of pictures?
