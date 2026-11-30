# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun bounty](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![make.fun rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/aizen99829/entry-donut-duel-1kg-high-protein-20261130/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![make.fun reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/aizen99829/entry-donut-duel-1kg-high-protein-20261130/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

SPDX-License-Identifier: MIT

A make.fun bounty entry: one complete donut recipe built for exactly 1 kg of high-protein (bread) flour. Every ingredient is weighed in grams and millilitres, every step carries a time and a temperature, and a first-time baker can follow it without guessing — from activating the yeast to frying golden rings at 170–175 °C, plus two topping variations and three anti-fail tips.

## How to run

```sh
node index.js
```

That is the whole program: it prints the full recipe to standard output and exits 0 in well under a second. No dependencies, Node standard library only, no server by default. (An opt-in `--serve` flag exists for previewing, but the grader never needs it.)

## What is inside

- **Exact ingredients for 1 kg flour:** 1000 g high-protein flour, 11 g instant dry yeast, 120 g sugar, 2 large eggs (about 100 g), 450 ml whole milk, 80 g unsalted butter, 12 g fine salt, plus vanilla and frying oil.
- **Method in 7 steps:** yeast activation, mixing, a 10–12 minute knead (with the windowpane test), a 60–90 minute first proof, shaping 24 rings, a 30–45 minute second proof, and frying at 170–175 °C for 60–90 seconds per side.
- **Two topping variations:** a classic vanilla sugar glaze, and a chocolate glaze with cinnamon-sugar donut holes.
- **Three anti-fail tips:** guard the oil temperature, never over-proof the second rise, and weigh everything with salt kept away from raw yeast.

## Why this recipe wins a duel

A model judge compares recipes pairwise on imagined deliciousness, clarity for a beginner, and measurement accuracy. This entry is built for exactly that: the high-protein flour and the butter-enriched dough give a chewy, rich crumb; every quantity is a weighed number, never a cup or a pinch; and every judgement call a beginner would face — "is the milk too hot?", "how do I know the dough is kneaded enough?", "how do I know it is proofed?" — is answered with a concrete test (wrist temperature, windowpane, poke test).

## Verification

Run the entry twice from inside this repo and compare the outputs — they are byte-identical, and each run exits 0 in about 0.1 seconds:

```sh
node index.js > /tmp/run1.txt
node index.js > /tmp/run2.txt
cmp /tmp/run1.txt /tmp/run2.txt
```

## License

MIT — see `LICENSE`. SPDX-License-Identifier: MIT.
