---
title: Build a sound zoo with AI
description: How the Sound Zoo works, and how you can build a game with Claude in one afternoon in which your child hears the first sound of animal names.
pubDate: 2026-12-17
translationKey: build-sound-zoo
age: "3–6 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - A few toy animals or an animal book
tags: [Learning game, Claude, Letters, Preschool]
---

In the [Sound Zoo](../../games4kids/anlaut-zoo/) an animal appears and is read aloud: “Which letter does mouse start with?”
Your child taps one of three or four letters. Get it right and the animal moves into your own zoo, which grows at the bottom of the screen.

Hearing the first sound of a word is one of the most important skills before learning to read.
The game is deliberately simple: one picture, one spoken word, a few buttons.

## Step 1: Play the zoo without a screen

Put a few toy animals on the table and play “I spy with my little ear”: “I can hear a **mmm** at the start.”
You will soon notice which animals work:

- **Good:** mouse, lion, fox, snake, zebra. The first sound is clear and matches the letter.
- **Tricky:** sheep, chick, owl, giraffe. “Sh”, “ch”, the O in owl and the soft G do not match the written letter.

Write down the good animals with their letter and an emoji. That is your data list.

## Step 2: Describe the first version

```text
Build a learning game for children aged 3 to 6 as a single HTML page.
A big animal emoji appears and the browser asks out loud
(Web Speech API, English): “Which letter does mouse start with?”
Below are three big buttons with letters (upper and lower case), one of them is right.
Right answer: “Yes! M as in mouse”, and the animal moves into a zoo bar.
Wrong answer: the button turns grey and the child tries again.
8 rounds, a star for every round answered right on the first try.
Here are our animals: A ant 🐜, B bear 🐻, C cat 🐱, ...
```

## Step 3: Test and improve

Let your child play and watch. Typical improvements afterwards:

- “Only show the animal's name after the answer, otherwise older siblings read it out.”
- “After the answer, highlight the first letter of the word in colour.”
- “Add a ‘Hear it again’ button.”
- “The same animal comes up too often. Draw animals like from a deck until each has had a turn.”
- “For parents: choose between 3 and 4 letters.”

## What's under the hood

- **Distractors:** The wrong letters are drawn at random from the other animals. So only letters appear that the child can also learn properly in the game.
- **A deck instead of pure chance:** A shuffled deck makes sure animals only repeat once all have had a turn.
- **Read-aloud in the browser:** Speech runs locally, without a server or an account.
- **One base for many games:** Stars, read-aloud, the collection bar and “try again” live in one shared building block on this site. If you build several games, ask Claude to create such a base once and only swap the rounds for each game.

## Ideas to build on

- **Last sounds:** “What sound does mouse end with?” Much harder and a good next step.
- **Your own photos:** Photos of your cuddly toys instead of emojis.
- **Farm or sea:** Other worlds with their own animals.

## Things to watch out for

- **Sound before letter name:** Say “mmm”, not “em”. The speech engine says the letter name, so add the sound yourself.
- **You check the list:** AI likes to suggest animals like “owl” for O. Say every word out loud.

## Conversation starter

> What sound does your name start with? Which animal would live next to you in your zoo?
