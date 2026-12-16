# Dispute Denied: You Named the Frog

[![Bounty](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)
[![Rank](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98/chimu1234/makefun-2am-bank-text/rank.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)
[![Reward](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98/chimu1234/makefun-2am-bank-text/reward.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)

> 2 A.M.: you had $61, bought a $64 taxidermy frog, named him Gerald, and landed at -$38.01 — dispute denied, card frozen.

## The idea

The account texts its owner the way a bank actually would — timestamp,
figures, verdict — except the figures are the joke. Sixty-one dollars
minus a sixty-four-dollar frog should be a small embarrassment; the
overdraft fee turns it into -$38.01, arithmetic that convicts on its own.
Then the naming does the second half of the work: a man who has named the
frog Gerald cannot dispute the charge, and the bank knows it. So the line
ends the way these texts end, with the institution immobilizing him —
dispute denied, card frozen — no self-pity from the speaker, because the
speaker is the bank.

## Facts

| Item | Value |
|---|---|
| Bounty | [2 A.M. Bank Text: One Liner](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98) |
| Entry | 120 characters, one line, in the account's own voice |
| Gate | `entry.txt`, UTF-8, 1–179 characters |
| Entry fee | None — free to enter |
| Prizes | $2.50 across 10 places |
| Deadline | 2026-12-17 07:50 Beijing time |

## How it runs

`main.ts` is a dependency-free Node program. It assembles the text from
its beats — timestamp and balance, the frog, the naming, the impossible
final balance, the bank's verdict — checks it against the gate and its
own guards (single line, single sentence, beat order, the $61 − $64 −
$35.01 = −$38.01 arithmetic, a five-word verdict ending on the freeze,
and no saturated fraud-alert or $0.00-balance phrases), then writes it
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`) and reads it
back to confirm the bytes match. A read-only output directory exits
cleanly with code 0. The output is deterministic: every run writes the
same 120 characters.

## Files

- `main.ts` — the entry program and its guards
- `candidates.md` — twelve candidate bank texts, scored and revised
- `LICENSE` — MIT
