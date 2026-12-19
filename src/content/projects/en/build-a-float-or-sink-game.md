---
title: Build a float-or-sink game with AI
description: How Float or Sink? works, and how you can build a little science game with Claude. Guess first, then watch, then try it for real.
pubDate: 2026-12-17
translationKey: build-float-or-sink
age: "4–8 (parents build, child explores)"
duration: "1 afternoon"
difficulty: easy
materials:
  - A large bowl or the sink filled with water
  - Household things (apple, spoon, cork, key, candle)
  - Laptop or tablet with an up-to-date browser
  - Access to Claude (claude.ai)
tags: [Learning game, Claude, Science, Experiment]
---

In [Float or Sink?](../../games4kids/schwimmt-oder-sinkt/) an object hangs above a water tank.
Your child guesses: will it float or sink? Then it drops into the water and the game explains why in one sentence.

That is science in its smallest form: **guess, experiment, explanation.** Guessing wrong is explicitly welcome. Surprises like the floating candle or the sinking egg are what stick.

## Step 1: Try it for real first

Fill a bowl with water and collect ten things. Before each drop, guess and tick it on a list with two columns.
A few things that almost always surprise:

- An **apple** floats, even though it feels heavy.
- An **orange** floats with its peel and sinks without it.
- A **candle** floats because wax is a bit lighter than water.
- A **fresh egg** sinks. With lots of salt in the water it floats.

Your list of results is the basis for the game.

## Step 2: Describe the first version

```text
Build a science game for children aged 4 to 8 as a single HTML page.
An emoji, e.g. 🍎, hangs above a drawn water tank.
The browser asks (Web Speech API, English): “What do you think: does the apple float or sink?”
Two big buttons: 🛟 floats and ⚓ sinks.
After the answer, the object drops into the water with an animation and stays on top or sinks to the bottom.
Then one sentence: “Good guess! The apple floats. There is lots of air hidden inside an apple.”
or “Surprise! …”. Then a “Next” button. 8 rounds.
Here are our objects with result and explanation: ...
```

## Step 3: Test and improve

- “Wait for us to press ‘Next’ before the next round. We want to talk about the explanation.”
- “The floating object should bob gently.”
- “Don't say ‘wrong’, say ‘Surprise!’.”
- “The explanations are too long. Two short sentences at most.”

## What's under the hood

- **The explanation comes from you:** Whether something floats is a fixed value in the data. The game does not simulate physics.
- **Animation with CSS:** The object drops into the water with a CSS transition, the bobbing is a small looping animation. Anyone who has “reduce motion” switched on in their system only sees the result.
- **Shared base:** Stars and read-aloud are shared with the other games on this site. Here, though, every answer counts and there is no second guess.

## Ideas to build on

- **Your own objects:** Photograph the things from your real experiment and add them.
- **Salt water mode:** A switch that makes the water salty. Suddenly the egg floats.
- **Plasticine boat:** A ball of plasticine sinks, shaped into a little bowl it floats. Ask Claude how to show that in the game.

## Things to watch out for

- **Check the facts:** AI explanations sound confident but are not always right. A potato can float or sink depending on the variety. Anything you have not tried yourself is better left out.
- **No water without supervision:** Always do the real experiment together.

## Conversation starter

> Was the game right when you tried it for real? And how does a computer “know” what floats anyway?
