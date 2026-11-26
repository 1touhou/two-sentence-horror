# Two-Sentence Horror

[![make.fun · u-suroto-two-sentence-horror-acea9253](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)
[![rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/1touhou/two-sentence-horror/rank.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)
[![reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/1touhou/two-sentence-horror/reward.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)

## The story

> I kept the voicemail my mother left the night she died because I liked falling asleep to her saying goodnight. Yesterday the recording changed, and now she says good morning.

The dread is in the second sentence: a dead woman's goodbye, kept for comfort, has quietly become a greeting — something on the other end is awake now, and it knows the narrator listens every night.

## How it works

`main.ts` is a deterministic Node 22 program using only the standard library.
It writes the two-sentence story above to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output` when the variable is unset or blank), after checking
the story is exactly two sentences and 1–400 characters long.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
