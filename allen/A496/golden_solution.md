# Golden Solution - A496

## Reference answer

$+\text{INL} = +2\ \text{LSB}$, $-\text{INL} = -1\ \text{LSB}$; $+\text{DNL} = +1\ \text{LSB}$, $-\text{DNL} = -2\ \text{LSB}$.

Treating the horizontal axis of [Fig. 1] as the normalized analog input $v_{in}/V_{REF}$ (fraction of full scale), all transitions fall on multiples of $V_{REF}/16$. Measuring the input in units of $V_{REF}/16$ across the sixteen intervals $n = 0, \dots, 15$ (namely $[n/16,\,(n+1)/16)$, closed at $16/16$), the ideal (gray) code steps up by 1 LSB at each interior multiple $k V_{REF}/8$ ($k = 1, \dots, 7$), giving $D_{id} = \lfloor n/2 \rfloor$:
- Actual (black) codes: 000 (0–1), 001 (1–3), 011 (3–6), 100 (6–7), 101 (7–9), 100 (9–12), 110 (12–13), 111 (13–16).
- Actual minus ideal ($D - D_{id}$) on the sixteen intervals: $0, +1, 0, +2, +1, +1, +1, +2, +1, 0, -1, -1, 0, +1, 0, 0$ → $+\text{INL} = +2\ \text{LSB}$ (on $3/16$–$4/16$ and $7/16$–$8/16$) and $-\text{INL} = -1\ \text{LSB}$ (on $10/16$–$12/16$).
- Vertical steps ($D_{cx} = D^{+} - D^{-}$, $\text{DNL} = (D_{cx} - 1)\ \text{LSB}$): $+1$ at $1/16$ ($\text{DNL} = 0$), $+2$ at $3/16$ ($\text{DNL} = +1$, code 010 missing), $+1$ at $6/16$ ($0$), $+1$ at $7/16$ ($0$), $-1$ at $9/16$ ($\text{DNL} = -2$, nonmonotonic), $+2$ at $12/16$ ($+1$), $+1$ at $13/16$ ($0$) → $+\text{DNL} = +1\ \text{LSB}$ and $-\text{DNL} = -2\ \text{LSB}$.

## Grading notes

+2: all four values right ($+\text{INL} = +2\ \text{LSB}$, $-\text{INL} = -1\ \text{LSB}$, $+\text{DNL} = +1\ \text{LSB}$, $-\text{DNL} = -2\ \text{LSB}$) with a consistent reading of both staircases. +1: three of the four right with the staircase topology read correctly (including the downward step at $9/16$) and the fourth wrong by a minor misread step or arithmetic slip. 0: two of the four right while still recognizing the downward step at $9/16$, or the right method with INL measured vertically against the infinite-resolution line instead of the ideal staircase (giving $+\text{INL} = +1.5\ \text{LSB}$, $-\text{INL} = -2\ \text{LSB}$, and $\text{DNL} = +1/-2\ \text{LSB}$). Answers that measure along the analog input axis instead of the stated digital-output-code convention (e.g., horizontal INL $+1/-1.5\ \text{LSB}$ relative to the ideal staircase and horizontal tread-width DNL $+0.5/-1\ \text{LSB}$) are at most 0 when internally consistent. −2 (asserted as fact): a fundamentally misread characteristic (such as missing the downward step at $9/16$, or taking the gray staircase as the actual one) leading to wrong values, or all four INL/DNL values wrong.
