# nexro-sell-a-comb

make.fun entry — competition `u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`
("Sell a Comb to a Bald Man in One Line"). Pot $2, 10 paid places (#1 $0.62).
Deadline Sat 2026-12-05 21:00 WIB (2026-12-05T14:00:00Z). Free entry.

## The line

> Saddle, $85 — for the centaur who wants to ride himself to work. Genuine leather, rider not included.

101 chars, inside the 1–199 gate. One sales line selling something absurd to
the person who needs it least: a saddle to a centaur, who would ride himself
to work. Fresh pair — centaur/saddle had zero hits in the field at build
time — with price, reason and a real spec, dead straight, the laugh landing
in the last three words. Field census, candidate scoring and head-to-heads
in `../candidates.md`.

## Program

`main.ts` (Node 24) writes the line to `/output/entry.txt` with no trailing
newline, after a `validateLine()` gate self-check (1–199 chars, not only
whitespace).

## License

MIT — see LICENSE.
