# Detailed solution - A496

Read both staircases off [Fig. 1] on a common input grid, subtract them interval by interval to get the INL, and read the signed height of each vertical step of the actual staircase to get the DNL. Both quantities are measured along the digital output code axis, in LSBs.

### Step 1 — Tabulate the two staircases

In [Fig. 1], the horizontal axis represents the normalized analog input $v_{in}/V_{REF}$ from $0/8$ to $8/8$ (where $V_{REF}$ is the full-scale reference voltage). Every transition in the figure falls on a multiple of $V_{REF}/16$, so divide the full input range into sixteen intervals of width $V_{REF}/16$, indexed by $n = 0, \dots, 15$ for $[n/16,\,(n+1)/16)$ (with the final interval closed at $16/16$). The ideal (gray) code steps up by 1 LSB at each interior multiple $k V_{REF}/8$ ($k = 1, \dots, 7$), so $D_{id} = \lfloor n/2 \rfloor$ on interval $n$. The actual (black) staircase reads, with the input in units of $V_{REF}/16$:

| Input interval ($V_{REF}/16$) | 0–1 | 1–3 | 3–6 | 6–7 | 7–9 | 9–12 | 12–13 | 13–16 |
|---|---|---|---|---|---|---|---|---|
| Actual code | 000 | 001 | 011 | 100 | 101 | 100 | 110 | 111 |

### Step 2 — INL, interval by interval

With $D$ the actual code and $D_{id}$ the ideal code on the same interval,

$$
\text{INL} = D - D_{id}\quad\text{(LSB)}.
$$

For example, on interval $n = 3$ ($3/16$–$4/16$), the actual code is $011 = 3$ while the ideal code is $001 = 1$, so $\text{INL} = 3 - 1 = +2\ \text{LSB}$.

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $D$ | 0 | 1 | 1 | 3 | 3 | 3 | 4 | 5 | 5 | 4 | 4 | 4 | 6 | 7 | 7 | 7 |
| $D_{id}$ | 0 | 0 | 1 | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 | 5 | 6 | 6 | 7 | 7 |
| INL | 0 | +1 | 0 | +2 | +1 | +1 | +1 | +2 | +1 | 0 | −1 | −1 | 0 | +1 | 0 | 0 |

Hence

$$
+\text{INL} = +2\ \text{LSB}\quad(\text{on }3/16\text{--}4/16\text{ and }7/16\text{--}8/16),\qquad
-\text{INL} = -1\ \text{LSB}\quad(\text{on }10/16\text{--}12/16).
$$

### Step 3 — DNL at each vertical step

At each vertical step of the actual staircase, let $D_{cx} = D^{+} - D^{-}$ be the signed step height (new code minus previous code, in LSBs), so $\text{DNL} = (D_{cx} - 1)\ \text{LSB}$:

| Step at input ($v_{in}/V_{REF}$) | $1/16$ | $3/16$ | $6/16$ | $7/16$ | $9/16$ | $12/16$ | $13/16$ |
|---|---|---|---|---|---|---|---|
| Codes | $000\to 001$ | $001\to 011$ | $011\to 100$ | $100\to 101$ | $101\to 100$ | $100\to 110$ | $110\to 111$ |
| $D_{cx}$ (LSB) | $+1$ | $+2$ | $+1$ | $+1$ | $-1$ | $+2$ | $+1$ |
| $\text{DNL}$ (LSB) | $0$ | $+1$ | $0$ | $0$ | $-2$ | $+1$ | $0$ |

Therefore

$$
+\text{DNL} = +1\ \text{LSB}\quad(\text{at }3/16\text{ and }12/16),\qquad
-\text{DNL} = -2\ \text{LSB}\quad(\text{at }9/16).
$$

As a consistency check, the sum of all signed steps is $\sum D_{cx} = +1 + 2 + 1 + 1 - 1 + 2 + 1 = +7\ \text{LSB}$, matching the net code span from 000 to 111. The $+2\ \text{LSB}$ step at $3/16$ skips code 010 completely (so code 010 is missing), whereas the $+2\ \text{LSB}$ step at $12/16$ ($100\to 110$) does not make code 101 missing because 101 already appeared on $7/16$–$9/16$; the downward step at $9/16$ ($101\to 100$) makes the characteristic nonmonotonic.
