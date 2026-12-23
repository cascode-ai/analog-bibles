# Detailed solution - A497

An ADC is monotonic if its digital output code never decreases as the analog input increases; equivalently, every vertical transition step of its transfer staircase must be upward ($D_{cx} > 0$, where $D_{cx} = D^{+} - D^{-}$ is the signed vertical code step in LSBs). Under the digital-output-code-referenced definition $\text{DNL} = (D_{cx} - 1)\ \text{LSB}$, any upward transition ($D_{cx} \ge +1\ \text{LSB}$) has $\text{DNL} \ge 0 > -1\ \text{LSB}$, whereas a downward transition ($D_{cx} \le -1\ \text{LSB}$) has $\text{DNL} \le -2\ \text{LSB} < -1\ \text{LSB}$, violating the $\text{DNL} > -1\ \text{LSB}$ monotonicity condition. Read the actual (black) staircase in [Fig. 1] and check the sign of every vertical step.

### Step 1 — Read the actual staircase

In [Fig. 1], the horizontal axis represents the normalized analog input $v_{in}/V_{REF}$ from $0/8$ to $8/8$ (where $V_{REF}$ is the full-scale reference voltage). Every transition of the black (actual) staircase lies on a multiple of $V_{REF}/16$. Expressing the input in units of $V_{REF}/16$:

| Input interval ($V_{REF}/16$) | 0–1 | 1–3 | 3–6 | 6–7 | 7–9 | 9–12 | 12–13 | 13–16 |
|---|---|---|---|---|---|---|---|---|
| Actual code | 000 | 001 | 011 | 100 | 101 | 100 | 110 | 111 |

### Step 2 — Check the direction of every step

Evaluate the signed vertical step $D_{cx} = D^{+} - D^{-}$ and $\text{DNL} = (D_{cx} - 1)\ \text{LSB}$ at each of the seven transitions:

| Transition ($v_{in}/V_{REF}$) | $1/16$ | $3/16$ | $6/16$ | $7/16$ | $9/16$ | $12/16$ | $13/16$ |
|---|---|---|---|---|---|---|---|
| Code change | $000\to 001$ | $001\to 011$ | $011\to 100$ | $100\to 101$ | $101\to 100$ | $100\to 110$ | $110\to 111$ |
| $D_{cx}$ (LSB) | $+1$ | $+2$ | $+1$ | $+1$ | $-1$ | $+2$ | $+1$ |
| $\text{DNL}$ (LSB) | $0$ | $+1$ | $0$ | $0$ | $-2$ | $+1$ | $0$ |

The fifth step is negative: at

$$
v_{in}=\frac{9}{16}V_{REF}\quad\left(=4.5/8\ \text{of full scale}\right)
$$

the output code drops from 101 to 100 ($D_{cx} = -1\ \text{LSB}$), giving $\text{DNL} = (-1 - 1)\ \text{LSB} = -2\ \text{LSB}$, which violates the $\text{DNL} > -1\ \text{LSB}$ monotonicity condition.

### Step 3 — Conclusion

The ADC is **not monotonic**: inputs in $[9V_{REF}/16,\,12V_{REF}/16)$ produce code 100, which is smaller than code 101 produced by inputs in $[7V_{REF}/16,\,9V_{REF}/16)$.

Note also that the $+2\ \text{LSB}$ step at $3V_{REF}/16$ ($001 \to 011$) skips code 010 completely, so code 010 is a missing code (whereas the $+2\ \text{LSB}$ step at $12V_{REF}/16$, $100 \to 110$, does not make code 101 missing because 101 already appeared on $[7V_{REF}/16,\,9V_{REF}/16)$). A missing code by itself does not break monotonicity, because the output code still never decreases there; it is the downward step at $9V_{REF}/16$ that makes the converter nonmonotonic.
