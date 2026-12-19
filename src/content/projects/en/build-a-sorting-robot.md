---
title: Build a sorting robot with AI
description: How the Sorting Robot works, and how you can build a game with Claude that shows how AI learns from examples. Including a version with no screen at all.
pubDate: 2026-12-17
translationKey: build-sorting-robot
age: "5–9"
duration: "1 afternoon"
difficulty: easy
materials:
  - Real fruit and vegetables from the kitchen
  - Paper and pens
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
tags: [Learning game, Claude, Machine learning, Getting started]
---

In the [Sorting Robot](../../games4kids/sortier-roboter/) your child teaches a robot to tell fruit from vegetables.
First your child sorts eight examples, then the robot guesses things it has never seen.
Train it wrong on purpose, and you get a robot that guesses wrong.

That is the core of machine learning in five minutes: **AI learns from examples and is only as good as those examples.**
In this guide you first play it through without a screen, then rebuild it with Claude.

## Step 1: Be the robot

Put fruit and vegetables on the table. Your child is the robot and may only ask three questions:

1. **Does it taste sweet?**
2. **Does it grow on a tree or bush?**
3. **Does it have seeds or a stone?**

For each item, draw a small card with three boxes (yes, no, a bit) and the word “fruit” or “vegetable”.
Then something new comes to the table, say a pear. Your child answers the three questions and looks for the **most similar card**.
If it says “fruit”, the guess is “fruit”.

That is exactly how the robot in the game works. The method is called “nearest neighbour” and is one of the oldest in AI.

## Step 2: Describe the first version

```text
Build a game for children aged 5 to 9 as a single HTML page
that shows how AI learns from examples.
Phase 1: The child sees 8 things one by one (emoji and name), e.g. apple,
carrot, banana, broccoli, and taps “fruit” or “vegetable”.
Phase 2: A robot guesses 6 new things. Each thing has three features:
sweet, grows on a tree or bush, has seeds (each 0, 0.5 or 1).
The robot finds the most similar training example (nearest neighbour) and
copies its answer. For each guess, show what it was reminded of
and whether it was right. At the end: how many were right. Big buttons, little text.
```

## Step 3: Test it and break it

Play once honestly and once wrong on purpose. Then ask:

- “Why did the robot think the cherry was a vegetable?” (Because it was reminded of the apple, which you sorted as a vegetable.)
- “What happens if we only show fruit?” Ask Claude to add that as a mode.
- “How does the robot actually recognise things?” Not by the picture! Only by the three numbers. That surprises many children.

Possible improvements to ask Claude for:

- “Show the three features of each thing as small symbols, so you can see what the robot sees.”
- “Let the child invent their own feature, e.g. ‘is red’.”
- “Add a tomato.” Botanically it is a fruit, in the kitchen a vegetable. A nice discussion about who actually decides what is right.

## Step 4: What's inside, technically

- **Features as numbers:** To the robot, each thing is just a list of three numbers, for example apple = [1, 1, 1], carrot = [0.5, 0, 0].
- **Similarity as distance:** The robot calculates how far apart two lists are (the differences are squared and added up). The smallest result wins.
- **Training is remembering:** Nearest neighbour doesn't really “learn”; the robot simply remembers every example. Modern AI works differently, but the basic principle of “generalising from examples” is the same.
- **All in the browser:** No server, no data going anywhere.

## Things to watch out for

- **First without, then with a screen:** The kitchen table version sticks longer than the game. The game is the confirmation.
- **Mistakes are the learning goal:** A robot that guesses wrong is not a failure but the most exciting moment.

## Conversation starter

> If a robot only knows what we show it: what would an AI think about the world if it had only seen pictures from our kitchen?
