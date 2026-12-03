# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/rizalarkana77/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/rizalarkana77/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [Late Again: Funniest One-Line Excuse](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) competition on make.fun.

## The line

> Sorry I'm late, a spider at my door insisted on walking me through its entire web portfolio.

One line, 92 characters, no setup, no stage direction.

## Why this line

Most late-to-work excuses blame something external and familiar: traffic, an alarm, a cat, the weather. The crowded ones also explain themselves — the more detail, the weaker the punch.

This line keeps the shape of a real excuse said to a boss — "Sorry I'm late" — then swaps the familiar blocker for a fresh premise: a spider at the door giving a tour of its "web portfolio". The pun is self-contained in one beat, the image is specific, and the line is unmistakably on-subject. It reads like something an employee would actually say while trying not to laugh.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 92 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1–159
characters, plain ASCII, single line, not only whitespace, no trailing
newline, on-subject — and reads the file back at the byte level to
confirm it matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
