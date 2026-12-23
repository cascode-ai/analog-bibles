# Detailed solution - A418

A small DNL with a large INL means the error builds up slowly but steadily, code after code. Since each DNL is the change in INL between neighbouring codes, the DNL limit caps how fast the INL can move, and a 3-bit DAC has only seven transitions. Counting them shows the combination is possible only if the characteristic is offset at codes 000 and 111; then one example is constructed and plotted.

### Step 1 — Relation between DNL and INL

With output $V_k$ (in LSB) for code $k$ and ideal output $k$:

$$
\mathrm{INL}_k=V_k-k,\qquad
\mathrm{DNL}_{k\to k+1}=(V_{k+1}-V_k)-1=\mathrm{INL}_{k+1}-\mathrm{INL}_k .
$$

### Step 2 — How fast the INL can change and which extreme pairs are feasible

With $|\mathrm{DNL}|\le0.5$ LSB, the INL changes by at most 0.5 LSB per transition. Reaching both $+1.5$ and $-1.5$ LSB requires a change of 3 LSB between the two extreme codes, so they must be at least

$$
\frac{3\ \mathrm{LSB}}{0.5\ \mathrm{LSB}}=6
$$

transitions apart. A 3-bit DAC has only 7 transitions (codes 000 to 111), so the $|\mathrm{DNL}|\le0.5$ LSB bound restricts the extreme codes to (000, 110), (000, 111) or (001, 111), or the same pairs with the signs swapped.

However, the specification also requires both $+0.5$ LSB and $-0.5$ LSB DNL to occur. This rules out (000, 111): if $\mathrm{INL}_0=+1.5$ LSB and $\mathrm{INL}_7=-1.5$ LSB, then

$$
\sum_{k=0}^{6}\mathrm{DNL}_{k\to k+1}=\mathrm{INL}_7-\mathrm{INL}_0=-3\ \mathrm{LSB}.
$$

Since each of the other six transitions satisfies $\mathrm{DNL}\ge -0.5$ LSB, any single transition $m$ obeys

$$
\mathrm{DNL}_{m\to m+1}=-3-\sum_{k\ne m}\mathrm{DNL}_{k\to k+1}\le -3-6(-0.5)=0,
$$

so $+0.5$ LSB DNL can never be reached. By symmetry, placing $-1.5$ LSB at 000 and $+1.5$ LSB at 111 forces every $\mathrm{DNL}_{m\to m+1}\ge 0$, so $-0.5$ LSB DNL can never be reached. Only the pairs (000, 110) and (001, 111) (each with either sign) are feasible.

### Step 3 — Offsets at codes 000 and 111 are required

In both feasible placements (000, 110) and (001, 111), the 6 transitions between the two INL extremes must each take the maximum magnitude ($-0.5$ LSB when going from $+1.5$ to $-1.5$, or $+0.5$ LSB when reversed), leaving the single remaining end transition (000→001 or 110→111) to supply the opposite-sign $\pm 0.5$ LSB DNL. Consequently, one of the endpoint codes 000 and 111 has $|\mathrm{INL}|=1.5$ LSB and the other has $|\mathrm{INL}|=1.5-0.5=1$ LSB; in every valid solution, both $|\mathrm{INL}_0|\ge 1$ LSB and $|\mathrm{INL}_7|\ge 1$ LSB.

If the output at code 000 were fixed at zero ($\mathrm{INL}_0=0$), then $|\mathrm{INL}_k|\le 0.5k$ would require $k\ge 3$ for any code reaching $\pm 1.5$ LSB. Two such codes in $\{3,4,5,6,7\}$ can be at most $7-3=4$ transitions apart, allowing at most $4\times 0.5=2$ LSB of INL change—strictly less than the required 3 LSB. Hence the specification is impossible with zero offset at code 000, and possible when an offset of at least 1 LSB is allowed.

### Step 4 — Construct the characteristic

Place $+1.5$ LSB at code 001 and $-1.5$ LSB at code 111. This uniquely forces all six transitions from 001 to 111 to have $\mathrm{DNL}=-0.5$ LSB (step $0.5$ LSB) and the remaining transition 000→001 to have $\mathrm{DNL}=+0.5$ LSB (step $1.5$ LSB), which fixes $\mathrm{INL}_0=\mathrm{INL}_1-0.5=+1$ LSB:

| Code | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| Output (LSB) | 1 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 | 5.5 |
| INL (LSB) | +1 | +1.5 | +1 | +0.5 | 0 | −0.5 | −1 | −1.5 |

The steps are 1.5, then 0.5 six times, so the DNLs are $+0.5$, then $-0.5$ six times. Check: largest INL $+1.5$ LSB (code 001), smallest $-1.5$ LSB (code 111); largest DNL $+0.5$ LSB (000→001), smallest $-0.5$ LSB (the other six transitions), all exactly as specified. Notice also that every step is positive ($\ge 0.5$ LSB), so the DAC is strictly monotonic.

### Step 5 — Plot

![Example 3-bit DAC characteristic with +1 LSB offset at code 000, a 1.5 LSB first step, and 0.5 LSB steps thereafter, giving ±1.5 LSB INL and ±0.5 LSB DNL](/q/A418/solution-curves.svg)

The output is normalized in LSB, so any full-scale value can be assumed. The characteristic combines a $+1$ LSB offset at code 000 with a large gain error (slope of only 0.5 LSB per code across 001 to 111), crossing the ideal line at code 100 ($V_4=4$ LSB, $\mathrm{INL}_4=0$). This is the typical way a large INL arises with a small DNL: no single step is badly wrong, but the errors accumulate.

Because each of the four signed choices of (000, 110) or (001, 111) fixes all seven DNLs uniquely, there are only four exact characteristics in total:
- Non-negative within $[0,7]$ LSB: `1, 2.5, 3, 3.5, 4, 4.5, 5, 5.5` LSB (plotted above) and `1.5, 2, 2.5, 3, 3.5, 4, 4.5, 6` LSB (extremes at 000 and 110).
- Sign-flipped counterparts (mathematically valid under the prompt's definitions, though containing negative outputs and exceeding 7 LSB): `−1, −0.5, 1, 2.5, 4, 5.5, 7, 8.5` LSB and `−1.5, 0, 1.5, 3, 4.5, 6, 7.5, 8` LSB.
