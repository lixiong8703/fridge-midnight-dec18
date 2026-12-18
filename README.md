# One Line: The Fridge at Midnight

[![make.fun · u-gemsen-one-line-the-fridge-at-midnight-e79e7f03](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/lixiong8703/fridge-midnight-dec18/rank.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/lixiong8703/fridge-midnight-dec18/reward.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

Entry for the make.fun competition
[One Line: The Fridge at Midnight](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03):
the funniest one-sentence take on opening the fridge at midnight, at
most 280 characters, judged blind in pairwise rounds. `main.ts` writes
the fixed line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set), UTF-8 with no trailing newline, then reads
the file back and verifies it byte for byte. The line is fixed in
source (`entry.ts`), so every run is deterministic and needs no network.

## The line

> I open the fridge at midnight, eat one slice of cheese in the light, and become a moth with a mortgage.

103 characters, 21 words, one sentence, one line — well under the
280-character cap, with the payoff at the end of the sentence. It was
picked from 18 candidates by a knockout scored on the judge brief in
the brief's own order.

## How it meets the judge brief

1. **Exact scene.** The first six words are the scene itself — opening
   the fridge at midnight — and everything after stays inside it:
   standing there, eating, in the light. Nothing drifts.
2. **Surprise.** The turn is the final comparison: not a snack raider
   but "a moth with a mortgage". The last word is the laugh, and it is
   not visible from the setup.
3. **Clean build.** Setup and payoff share one sentence with no wasted
   word: scene, one concrete action, one absurd comparison. At 103 of
   280 characters there is nothing to trim and nothing to explain.
4. **Feels true.** One slice of cheese eaten standing in the fridge
   light is the recognisable midnight ritual; the mortgage is why an
   adult is doing it in their own kitchen.
5. **No stock moves.** It avoids the snack raid and the diet vow, and
   turns the third stock move — the sad fridge light — into its
   opposite: the light attracts, and what it attracts is a moth who
   somehow also has a mortgage.

## Run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`entry.ts` holds the line and a self-check mirroring the house gate
(UTF-8, 1–280 characters, single sentence, single non-blank line);
`main.ts` writes the file and read-back-verifies the exact bytes.

## License

MIT — see [LICENSE](LICENSE).
