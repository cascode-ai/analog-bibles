# Golden Solution - A416

## Reference answer

Many characteristics satisfy the specification; one valid example (outputs in LSB, $\mathrm{LSB} = \mathrm{FSR}/8$):

| code | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| output (LSB) | 0 | 1 | 3 | 3 | 4 | 4 | 6 | 7 |
| INL (LSB) | 0 | 0 | +1 | 0 | 0 | −1 | 0 | 0 |

- Steps between adjacent codes: $1, 2, 0, 1, 0, 2, 1\ \mathrm{LSB}$, so $\mathrm{DNL} = 0, +1, -1, 0, -1, +1, 0\ \mathrm{LSB}$.
- $+\mathrm{INL} = +1\ \mathrm{LSB}$ (code `010`), $-\mathrm{INL} = -1\ \mathrm{LSB}$ (code `101`); $+\mathrm{DNL} = +1\ \mathrm{LSB}$ (`001→010`, `101→110`), $-\mathrm{DNL} = -1\ \mathrm{LSB}$ (`010→011`, `100→101`).

![Example 3-bit DAC output versus code, showing INL of +1 and −1 LSB and DNL of +1 and −1 LSB against the ideal characteristic](/q/A416/solution-curves.svg)

Features every valid answer has: a transfer curve (or staircase) that rises by $2\ \mathrm{LSB}$ at some transition ($\mathrm{DNL} = +1\ \mathrm{LSB}$) and stays flat (step $0$, $\mathrm{DNL} = -1\ \mathrm{LSB}$) at some transition, and that lies exactly $1\ \mathrm{LSB}$ above the ideal characteristic at some code and exactly $1\ \mathrm{LSB}$ below it at another, never farther. Because both are measured against the same ideal characteristic, $\mathrm{DNL}_{k\to k+1} = \mathrm{INL}_{k+1} - \mathrm{INL}_k$, which is a quick consistency check for any proposed plot.

## Grading notes

Many answers are correct; check the candidate's levels yourself ($\mathrm{INL}_k = V_k - k$, $\mathrm{DNL}_{k\to k+1} = (V_{k+1} - V_k) - 1$).
+2: a plotted or tabulated 3-bit characteristic whose INL extremes are exactly $+1$ and $-1\ \mathrm{LSB}$ and whose DNL extremes are exactly $+1$ and $-1\ \mathrm{LSB}$, with the INL/DNL values stated or evident. A notation slip in a general formula (e.g. DNL written in volts without dividing by $V_{\mathrm{LSB}}$) is trivial when all the stated INL and DNL values are correct, and does not lower +2. +1: a valid characteristic with a mislabelled INL or DNL value in the explanation, or a characteristic staying within $\pm 1\ \mathrm{LSB}$ where three of the four extremes are exact and the fourth is within $0.5\ \mathrm{LSB}$ of the specification. 0: a plausible non-ideal characteristic with no check of INL/DNL, or a characteristic that stays within $\pm 1\ \mathrm{LSB}$ but misses more than one extreme (or misses an extreme by more than $0.5\ \mathrm{LSB}$). −2 (asserted as fact): a characteristic claimed to meet the specification that clearly violates it (e.g. an INL of $2\ \mathrm{LSB}$ or a 3-LSB step), DNL computed as the deviation of a level from the ideal (confusing DNL with INL), or the ideal characteristic itself presented as the answer.
