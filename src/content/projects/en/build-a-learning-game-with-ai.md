---
title: Build your own learning game with AI
description: How the Games4Kids Learning World was made, and how you and your kids can build a 3D learning game with Claude without knowing how to code.
pubDate: 2026-12-16
translationKey: build-learning-game
age: "5–10 (with parents)"
duration: "2–3 afternoons"
difficulty: medium
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - Paper and pens for your child's ideas
  - Some patience while experimenting
tags: [Learning game, Claude, Game development]
---

The [Games4Kids Learning World](../../games4kids/lernwelt/) is a colourful block world with Blocks, Football, Volcano and Space.
You walk around with your animal, find question marks and solve puzzles about maths, letters, spatial thinking and animals.
It was built entirely in conversation with Claude. This guide shows how you can build something like it together.

The exciting part is not just the finished game. Your child experiences that they can **describe ideas** and an AI builds something from them,
and that you have to **test, critique and improve** the result.

## Step 1: Invent the game on paper

Before typing anything, let your child draw the game. These questions help:

- **Where does it take place?** An island, a football stadium, a volcano, outer space?
- **Who am I?** Which animal or character walks around?
- **What do I have to do?** For example: find question marks, each one is a small puzzle.
- **What do I learn?** Maths, letters, shapes, animals?
- **What is the reward?** Stars, new friends, a new world?

As parents, you then turn this into a description. That is your "game design document".

## Step 2: Describe the first version

Open Claude and describe the game as precisely as you can. Explicitly ask for a **single HTML file** that runs in the browser.
Claude then shows it as an artifact you can try right away.

```text
Build a learning game for children aged 5 to 8 as a single HTML page.
The child picks a world (Blocks, Football, Volcano, Space), enters their name
and picks an animal. Then they walk around a 3D block world (isometric view).
Question marks are hidden everywhere. Each question mark starts a puzzle about
maths, letters, spatial thinking or animals. Correct answers earn stars.
Big buttons, little text, puzzles are read aloud.
Move with arrow keys, by tapping the path, or with an on-screen d-pad on tablets.
```

The first version will not be perfect. That is normal and part of the process.

## Step 3: Test and improve together

Now comes the best part: your child plays and you note what stands out. Every observation becomes a new request to Claude, for example:

- "The puzzles are too hard. Add three levels and adjust the level automatically."
- "My child can't read yet. Read every puzzle aloud using the most natural voice."
- "When I reload the page, all the stars are gone."
- "The caves are boring. Generate a new maze every time."

Small steps work better than one huge list.

## Step 4: What's under the hood

Curious parents and older kids can take a look inside. Just ask Claude: "Explain how this part works."

- **3D graphics with three.js:** The world is made of many small cubes. The pixel textures (grass, wood, water) are painted in code; there are no image files.
- **Random but repeatable worlds:** A random generator with a fixed seed makes the island look the same every time. Caves and houses are generated as mazes.
- **Pathfinding:** When you tap somewhere, a breadth-first search finds the shortest way there. A classic algorithm you can explain to kids with a paper maze.
- **Puzzle generator:** Puzzles are not stored but generated fresh each time.
- **Adaptive difficulty:** Three correct answers in a row raise the level, two wrong ones lower it. Parents can set the starting level and topics under "Für Eltern".
- **Read-aloud:** The browser's speech output reads the puzzles. The game automatically picks the most natural voice.
- **Saving without a server:** Name, stars and friends are kept in the browser's local storage. Nothing leaves the device.

The game itself is in German so far. Ask Claude for an English version if you'd like to build one.

## Step 5: Share the game

Finished artifacts can be shared via a link on claude.ai. To show the game on your own website like here, download the HTML file
and put it there. The guide [Build your own website with AI](../build-a-website-with-ai/) explains how.

Tip: Ask Claude to store external fonts and libraries locally. Then the game loads nothing from third-party servers and you need no cookie banner.

## Things to keep in mind

- **Short sessions:** A learning game is still screen time. 15 to 20 minutes at a time is plenty.
- **No real data:** A nickname is enough instead of the real name.
- **You are the quality control:** Check the puzzles and answers. AI makes mistakes, including in maths or animal facts.

## Conversation starter

> Who actually built this game: you, me or the AI? And what would the AI have built without your ideas?
