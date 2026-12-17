---
title: Build a counting game with AI
description: How Count & Match works, and how you can build a counting game with Claude that shows amounts like a ten frame and counts aloud.
pubDate: 2026-12-17
translationKey: build-counting-game
age: "3–6 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - An egg box for ten eggs and small things to count
tags: [Learning game, Claude, Maths, Preschool]
---

In [Count & Match](../../games4kids/mengen-zahlen/) a few pictures appear, for example six apples, and the game asks: “How many apples can you see?”
Your child taps the right one of three numbers. Tapping each picture makes the game count aloud.

The pictures always sit in **rows of five**, like the ten frame used in primary school. That way children also learn to recognise small amounts at a glance, without counting.

## Step 1: Counting with an egg box

An egg box for ten eggs is a perfect ten frame: two rows of five.
Put pasta, marbles or jelly sweets in it and ask: “How many are there?” Watch for:

- Does your child count each thing exactly once? Touching or tapping helps.
- Do they recognise a full row of five without counting?

The game should practise exactly these two things.

## Step 2: Describe the first version

```text
Build a counting game for children aged 3 to 6 as a single HTML page.
1 to 5 (level 1) or 1 to 10 (level 2) identical emojis appear,
arranged in rows of five like a ten frame.
The browser asks out loud (Web Speech API, English): “How many apples can you see?”
Below are three big number buttons, the wrong ones are close to the right number.
When the child taps an emoji, it is marked and counted aloud (“one”, “two”, …).
8 rounds with stars. Mind singular and plural: “There is one strawberry”.
```

## Step 3: Test and improve

- “The same number comes up twice in a row. Prevent that.”
- “The wrong numbers are too far away (2 and 9 for 8), then you don't need to count. Use neighbouring numbers.”
- “Each picture may only be counted once, otherwise my child loses track.”

## What's under the hood

- **Close distractors:** The wrong answers are at most two away from the right one. Guessing doesn't pay, counting does.
- **Ten-frame grid:** A CSS grid with five columns makes sure every row has exactly five places.
- **Counting by tapping:** Every picture remembers whether it has been counted and gets a small number.

## Ideas to build on

- **Dice patterns:** Amounts as dice dots instead of rows.
- **One more:** “Another apple arrives. How many are there now?”
- **No counting:** Show the pictures for one second only. That trains the eye.

## Things to watch out for

- **Counting is more than reciting:** Many children can say the numbers up to 20 but cannot yet reliably count things. Tapping shows you where your child is.
- **Up to 5 first:** Only move to “up to 10” once up to 5 works reliably.

## Conversation starter

> How many fingers do you have? And how does the computer know how many apples it has drawn?
