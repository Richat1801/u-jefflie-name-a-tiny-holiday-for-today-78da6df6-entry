# Wrong-Hand Compliment Day — a tiny holiday for today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Richat1801/u-jefflie-name-a-tiny-holiday-for-today-78da6df6-entry/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Richat1801/u-jefflie-name-a-tiny-holiday-for-today-78da6df6-entry/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

Entry for the make.fun bounty **Name a Tiny Holiday for Today**: invent one
tiny holiday — a name plus a one-line way to celebrate it — in at most 140
characters, judged on charm and originality first, then a memorable name, a
celebration you could actually do today, and landing without filler.

## The holiday

> **Wrong-Hand Compliment Day: handwrite someone a compliment with your wrong
> hand — every wobbly letter proves you meant it.**

Anyone can do it today with a pen and scrap paper, it costs nothing, and the
imperfection is the point: the shaky handwriting is visible proof of effort,
which is what makes the compliment land.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of twelve original candidate holidays — Second-Sock Day, Doorway Pause
Day, Pocket Lint Festival, Plant Gossip Day, and friends — each scored in code
against the published judge criteria with charm and originality weighted
heaviest. The top scorer is asserted to fit the 1–140 character gate and
written to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
