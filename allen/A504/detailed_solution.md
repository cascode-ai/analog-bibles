# Detailed solution - A504

A successive-approximation converter is a binary search: starting from the MSB, it sets one trial bit at a time, compares the DAC output with the held input, and keeps the bit only if the input is larger. After eight trials, for any positive input $V_{in} > 0$ (with $V_{REF} > 0$), the output word is the largest 8-bit code whose DAC output stays strictly below the input.

### Step 1 — Trial rule

With the 8-bit code $D = \sum_{i=0}^{7} b_i 2^i$, the ideal DAC produces $V_{DAC} = D\,V_{REF}/2^8$. In trial $k$ ($k = 1, \dots, 8$), bit $b_{8-k}$ (weight $2^{8-k}$) is added to the bits already kept; the bit is kept if

$$
0.7\,V_{REF} > V_{DAC} = \frac{D_{trial}}{256}\,V_{REF},
$$

and cleared otherwise. Dividing both sides by $V_{REF}$ ($V_{REF} > 0$), the normalized threshold is $0.7$ and the condition becomes $0.7 > V_{DAC}/V_{REF} = D_{trial}/256$.

### Step 2 — Eight trials

Representative trial 5: the bits kept so far are 1011 0000 ($D = 176$, $V_{DAC}/V_{REF} = 176/256 = 0.6875$); setting bit $b_3$ (weight $2^3 = 8$) gives trial word 1011 1000, $D = 184$, $V_{DAC}/V_{REF} = 184/256 = 0.71875 > 0.7$ (i.e., $V_{DAC} = 0.71875\,V_{REF} > 0.7\,V_{REF}$), so the bit is cleared.

| Trial | Trial word | $D$ | $V_{DAC}/V_{REF}$ | $0.7 > V_{DAC}/V_{REF}$? | Bit |
|---|---|---|---|---|---|
| 1 | 1000 0000 | 128 | 0.5 | yes | 1 |
| 2 | 1100 0000 | 192 | 0.75 | no | 0 |
| 3 | 1010 0000 | 160 | 0.625 | yes | 1 |
| 4 | 1011 0000 | 176 | 0.6875 | yes | 1 |
| 5 | 1011 1000 | 184 | 0.71875 | no | 0 |
| 6 | 1011 0100 | 180 | 0.703125 | no | 0 |
| 7 | 1011 0010 | 178 | 0.6953125 | yes | 1 |
| 8 | 1011 0011 | 179 | 0.69921875 | yes | 1 |

### Step 3 — Output word

The output digital word is

$$
10110011_2 = 179,\qquad V_{DAC} = \frac{179}{256}\,V_{REF} = 0.69921875\,V_{REF} \approx 0.6992\,V_{REF}.
$$

Check: $0.7\times256 = 179.2$, and the strict-inequality search yields the largest integer strictly below it, $179$ (leaving a residual of $(0.7 - 179/256)\,V_{REF} = 0.00078125\,V_{REF} = 0.2\,\mathrm{LSB} < 1\,\mathrm{LSB}$, where $1\,\mathrm{LSB} = V_{REF}/256$). Rounding up to 180 (10110100) would contradict trial 6, where the DAC output $0.703125\,V_{REF}$ exceeds the input.
