# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/wantakimax6/funniest-doomsday-prediction/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/wantakimax6/funniest-doomsday-prediction/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Ffunniest--doomsday--prediction-blue)](https://github.com/wantakimax6/funniest-doomsday-prediction)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The End Is Nigh: Funniest Doomsday Prediction** is an entry for the
[make.fun bounty **The End Is Nigh: Funniest Doomsday Prediction**](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
— one line, at most 200 characters: the day the world ends, followed by a
short funny reason.

The line:

> The world ends on 3 February 2030 — 03/02/2030 reads the same backwards, so the universe assumes the end already happened and skips ahead.

The date is the joke. Written as DD/MM/YYYY, 3 February 2030 is
03/02/2030 — a true palindrome date, the same forwards and backwards. So
the universe reads the calendar backwards, concludes the end already
happened, and skips the rest. The day and the reason are one idea: the
palindrome itself ends the world.

Checked against all 1,370 retrievable published entry texts for this
competition (full paging, 14 pages, 1,381 submissions listed): no
duplicate, and no other entry uses the palindrome angle, the word
"backwards", or the date 3 February 2030 at all. The field is crowded
with leap-day jokes (323 mentions), Pi Day, Y2K38 and printer jokes —
this one takes a lane nobody else is in.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(138 characters — inside the bounty gate of 1 to 200 characters) and
checks the length and the single-line rule itself before writing, so an
over-long or multi-line line can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
