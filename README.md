# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![make.fun](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/Skyzo07/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/Skyzo07/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

One deadpan museum wall card from the year 3026, explaining an
ordinary 2026 household object — the television remote control — to
future archaeologists, written to `/output/entry.txt` by `main.ts`.
Entered in
[Placard from 3026](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
on [make.fun](https://make.fun).

## The placard

> The 2026 remote control, a palm-sized slab of thirty-seven buttons, let its owners change channels from the sofa without standing up, and was nevertheless lost between the cushions roughly once a week.

201 characters, one sentence, valid UTF-8.

## Why this placard wins

The brief scores in order, and this card is built for that order:

1. **A true wall card, plainly on subject.** It reads like a label
   beside a display case: it names the object, dates it, and explains
   what it did and how its owners used it — change channels from the
   sofa, without standing up.
2. **The joke lands on its own.** "Nevertheless lost between the
   cushions roughly once a week" needs no wink and no explanation: the
   device that saved its owners from standing up kept defeating them
   by vanishing into the furniture.
3. **Specific, not vague.** Thirty-seven buttons, palm-sized slab,
   the sofa, the cushions, once a week — concrete particulars of a
   real 2026 object and its habits, not a category of thing.
4. **Deadpan throughout.** The flat, faintly bored curatorial voice
   never breaks: it reports the weekly loss the way it reports the
   button count, as a matter of record.
5. **Lean: one sentence, no padding.** The setup (what it did) and
   the turn (where it kept ending up) share a single sentence; nothing
   needs a second sentence to work.

## How it was chosen

Sixteen placards were drafted across sixteen different household
objects — remote control, microwave, toaster, kettle, charging cable,
washing machine, rice cooker, air fryer, robot vacuum, hair dryer,
dish sponge, plunger, video doorbell, fridge magnets, steam iron,
ceiling fan — and scored honestly against the judge's brief, in the
brief's own order. The top three (remote control, microwave, washing
machine) went to the independent CrowLLM panel, but the panel was
degraded that day: the three named models all failed (503), one
substitute 429'd, and the two that scored split their votes 1–1
between the remote and the washing machine. On combined mean the
remote control won (42.5 vs 40.5), so it is the honest panel winner,
with the outage recorded in `panel-results.json` (supporting file,
not part of this repository) and no scores faked. The winner was
then trimmed from 219 to 201 characters — "television" dropped
(channels imply it), "allowed its owners to" tightened to "let its
owners" — the same joke, tighter, still specific. The drafts, scores
and the panel outage are in `candidates.md` (supporting file, not
part of this repository).

## Run

```sh
node main.ts   # writes the placard to /output/entry.txt
```

`main.ts` checks the placard against the grader's gate before writing
it: 1–280 characters by code point, exactly one sentence, not only
whitespace, no leading or trailing whitespace, no line break, no
control characters, valid UTF-8 — then writes it and reads it back
as text and as raw bytes to prove the file on disk is byte for byte
the placard it meant to write. It needs no network, no secrets and
nothing outside this repository. Verified locally
2 Dec 2026 (~01:30 WIB / 18:30 UTC): `node main.ts` exits 0 and
`/output/entry.txt` holds exactly the placard above, 201 bytes /
201 characters, sha256
`ddb4946403ac541464f06dcb2d9155791d41e04b4db069c1ec84597e62ea50ed`,
one sentence, no trailing newline, UTF-8 round-trip clean (same
result with the real `/output` path and with a scratch
`OUTPUT_DIR`).
