---
title: Build a rhyming game with AI
description: How Rhyme Pairs works, and how you can build a game with Claude in which your child hears rhymes, no reading required.
pubDate: 2026-12-17
translationKey: build-rhyming-game
age: "4–6 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - A favourite rhyming book
tags: [Learning game, Claude, Language, Preschool]
---

In [Rhyme Pairs](../../games4kids/reim-paare/) the game shows a picture, for example a cat, and asks: “What rhymes with cat? Hat, frog or spoon?”
Your child taps the matching picture. Rhymes they find are collected at the bottom.

Spotting rhymes means listening to the **end** of a word and briefly forgetting what it means. For many children that is a real lightbulb moment.

## Step 1: Collect rhyme pairs

Read a rhyming book aloud and leave out the last word: “The cat sat on the …?”
Then look for pairs that have a good picture:

- **Good:** cat and hat, moon and spoon, bee and tree, cake and snake.
- **Careful:** pairs that only rhyme in some accents, or where the picture is unclear (“dream”).

The important bit: every pair should be its **own rhyme family**. Otherwise a wrong picture might rhyme by accident.

## Step 2: Describe the first version

```text
Build a rhyming game for children aged 4 to 6 as a single HTML page.
At the top a big emoji with its word, e.g. 🐱 cat.
The browser asks out loud (Web Speech API, English): “What rhymes with cat? Hat, frog or spoon?”
Below are three big picture buttons, one rhymes. The other two come from other rhyme pairs.
Right: “Yes! Cat and hat, they rhyme!” Wrong: the button turns grey, try again.
8 rounds with stars. Our pairs: cat/hat 🐱🎩, moon/spoon 🌙🥄, ...
```

## Step 3: Test and improve

- “Sometimes the first word should be the question, sometimes the second.”
- “When the answer is wrong, say which word was chosen: ‘Frog does not rhyme with cat.’”
- “Read the answer options out with the question, my child cannot read yet.”

## What's under the hood

- **Pairs instead of rules:** The game does not know what a rhyme is. It only knows your pairs. Whether two words rhyme is decided by you when collecting.
- **Distractors from other families:** Because every pair is its own rhyme family, the wrong answers are guaranteed to be wrong.
- **Shared base:** Stars, read-aloud and the collection bar are shared with the other games on this site.

## Ideas to build on

- **Rhyme memory:** The Letter Memory with rhyme pairs instead of letter and picture.
- **Silly rhymes:** The child makes up a word, you record it and play it back.
- **Rhyme detective:** Three pictures, which one does *not* rhyme?

## Things to watch out for

- **AI does not always rhyme cleanly:** Let Claude suggest pairs, but say each one out loud. And does your child actually know the word?
- **Short words first:** One-syllable pairs are the easiest.

## Conversation starter

> What rhymes with your name? And can a computer write poems that rhyme?
