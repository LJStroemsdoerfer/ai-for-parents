---
title: Build a feelings game with AI
description: How Name the Feeling works, and how you can build a game with Claude that matches faces and everyday situations to the five basic feelings. Including the question of whether AI has feelings.
pubDate: 2026-12-17
translationKey: build-feelings-game
age: "3–7 (parents build, child tests)"
duration: "1 afternoon"
difficulty: easy
materials:
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
  - A mirror
tags: [Learning game, Claude, Feelings, Social-emotional]
---

[Name the Feeling](../../games4kids/gefuehle-erkennen/) has two levels.
With **faces** an emoji face appears and your child chooses: happy, sad, angry, scared or surprised?
With **situations** a short story is read aloud (“Your ice cream falls on the floor.”) and the question is: how would you feel?

Being able to name feelings helps children deal with them. And it leads straight to one of the most exciting questions about AI: can a machine recognise feelings, or even have them?

## Step 1: Faces in the mirror

Stand in front of a mirror together and pull the five faces. What do the eyes, eyebrows and mouth do?
Then tell each other situations from real life. You will notice:

- With faces there is usually one clear answer.
- With situations, not always. When a balloon pops, one child is surprised, another startled, a third sad.

This observation matters for the blueprint: the game must not simply say “wrong” for situations.

## Step 2: Describe the first version

```text
Build a feelings game for children aged 3 to 7 as a single HTML page.
Five feelings: happy 😀, sad 😢, angry 😠, scared 😨, surprised 😮.
Level “faces”: a different emoji face appears (e.g. 😭), the child chooses from three feelings.
Level “situations”: a short story is read aloud (Web Speech API, English).
Each situation has an expected feeling and other feelings that also fit.
If the answer also fits, say: “That could be! Lots of people would also be …”
For the expected answer, give a short tip, e.g. “Breathing deeply helps.”
8 rounds with stars. Here are our situations: ...
```

## Step 3: Test and improve

- “Read the three feelings out with the question.”
- “In faces mode, never show exactly the same emoji as on the button, otherwise it is just matching pictures.”
- “For wrong answers in faces mode: ‘Look again at the eyes and the mouth.’”

## What's under the hood

- **More than one right answer:** Every situation has a list of feelings that also fit. That lets the game tell apart “exactly”, “could be” and “probably not”.
- **Variants, not copies:** Each feeling has several faces. The child has to recognise the feeling, not the picture.
- **Shared base:** Stars, read-aloud and “try again” are shared with the other games on this site.

## Ideas to build on

- **Your own photos:** Take photos of your own faces for the five feelings.
- **Feelings meter:** How strong is the feeling, a little or a lot?
- **What helps?** After the feeling, ask what would feel good now.

## Things to watch out for

- **No feeling is wrong:** Explain to your child that in situations the game only says what *many* people would feel.
- **Emojis exaggerate:** Real faces are quieter. The mirror is the better exercise, the game is the reminder.

## Conversation starter

> An AI can tell whether a face is smiling. But is it happy itself? Where do you think it learned what a sad face looks like?
