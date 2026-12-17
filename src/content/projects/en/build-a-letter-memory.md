---
title: Build a letter memory game with AI
description: How the Letter Memory was made, and how you can build your own memory game with read-aloud in one afternoon, using your child's favourite words.
pubDate: 2026-12-17
translationKey: build-letter-memory
age: "3–6 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - A list of your child's favourite words
tags: [Learning game, Claude, Letters, Preschool]
---

The [Letter Memory](../../games4kids/buchstaben-memory/) is a classic memory game with a twist:
a pair is a **letter** and a **picture**, for example “B” and a bear.
Every card is read aloud when it is turned over, so it already works for children who cannot read yet.

It is the simplest game on this site and a good first try if you have never built anything with AI.
Your child is not the programmer here, but the **ideas person and play tester**.

## Step 1: Collect the words

Sit down together and collect words your child likes: animals, food, vehicles, family names.
Say each word slowly and listen for the first sound together. You will quickly notice that not every word works:

- **Good:** “mmmoon”, “sssun”, “fffish”. The first sound is long and clear.
- **Tricky:** “ship” (“sh” is not an S), “knee” (silent K), “owl” (the O sounds different).

This sorting is already the first lesson. At the end you have one word and a matching emoji per letter.

## Step 2: Describe the first version

Open Claude and describe the game. Ask for a **single HTML file**, then you can try the result right away as an Artifact.

```text
Build a memory game for children aged 3 to 6 as a single HTML page.
A pair is a letter card (big A, small a below it)
and a picture card (emoji and word, e.g. 🍎 Apple).
When a card is turned over, the browser reads it aloud (Web Speech API, English).
For a pair it says, for example, “A as in apple!”.
The child can choose 3, 4, 6 or 8 pairs. Big cards, little text,
easy to use with a finger on a tablet. Here are our words:
A Apple 🍎, B Bear 🐻, C Cat 🐱, ...
```

## Step 3: Test and improve

Let your child play and just watch. Every observation becomes a short request to Claude. For us, these were things like:

- “The cards turn back too quickly. Keep them open for 1.5 seconds.”
- “The voice sounds like a robot. Use the best English voice the browser has and speak a bit slower.”
- “You can click the next card while the others are still turning. Block that briefly.”
- “At the end, show all the pictures that were found.”

Small steps work better than one long list.

## Step 4: What's inside, technically

- **Shuffling:** The cards are shuffled with the Fisher–Yates method, a fair method where every order is equally likely. Ask Claude how it works and try it with real playing cards.
- **Flip effect:** Each card has a front and a back stacked on top of each other; a 180-degree CSS rotation shows the other side.
- **Read-aloud without a server:** Speech is built into the browser (Web Speech API). No data is sent anywhere and no account is needed.
- **Accessibility:** Every card is a real button with a label, so the game also works with a keyboard and screen reader.

## Ideas for building further

- **Family memory:** Your own photos instead of emojis: “G as in Grandma”, “D as in Dad”.
- **Upper and lower case:** Pairs of “A” and “a” instead of letter and picture.
- **Rhymes:** Pairs like cat and hat, moon and spoon.

## Things to watch out for

- **Sound before letter name:** Say the sound while playing (“mmm as in moon”). That helps more with learning to read later than “em”.
- **You are the quality control:** Check every word-picture pair. AI sometimes picks words whose first sound doesn't match.
- **Short rounds:** Three or four pairs are plenty at the start.

## Conversation starter

> Which word would you pick for the first letter of your name? And how does the computer actually know how to say it?
