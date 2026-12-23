# Golden Solution - A418

## Reference answer

It is possible, but only if the outputs at codes 000 and 111 are each offset from their ideal values by at least 1 LSB (in fact, one by 1 LSB and the other by 1.5 LSB). Example (outputs in LSB, valid for any full-scale value):

| code | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| output | 1 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 | 5.5 |
| INL | +1 | +1.5 | +1 | +0.5 | 0 | −0.5 | −1 | −1.5 |

![Example 3-bit DAC characteristic with +1 LSB offset at code 000, a 1.5 LSB first step, and 0.5 LSB steps thereafter, giving ±1.5 LSB INL and ±0.5 LSB DNL](/q/A418/solution-curves.svg)

Steps are 1.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5 LSB, so DNL = +0.5, −0.5, −0.5, −0.5, −0.5, −0.5, −0.5 LSB: +DNL = +0.5 LSB, −DNL = −0.5 LSB; +INL = +1.5 LSB (code 001), −INL = −1.5 LSB (code 111). The characteristic is a +1 LSB offset at code 000 combined with a large gain error (half-LSB steps on six of the seven transitions), crossing the ideal line at code 100 (4 LSB, INL = 0).

There are only four exact characteristics meeting both $\pm 0.5$ LSB DNL and $\pm 1.5$ LSB INL. Besides the example above, the only other non-negative example is 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 6 LSB (INL extremes at 000 and 110). Swapping the signs of all INLs and DNLs yields two further mathematically valid sequences, −1, −0.5, 1, 2.5, 4, 5.5, 7, 8.5 LSB and −1.5, 0, 1.5, 3, 4.5, 6, 7.5, 8 LSB, though they require negative outputs and exceed 7 LSB.

Why the offset is required: $\mathrm{DNL}(k\to k+1) = \mathrm{INL}(k+1) - \mathrm{INL}(k)$, so with $|\mathrm{DNL}| \le 0.5$ LSB the INL changes by at most 0.5 LSB per transition. Going from $+1.5$ to $-1.5$ LSB (3 LSB) takes at least 6 transitions, and a 3-bit DAC has only 7, restricting the extreme codes to (000, 110), (000, 111) or (001, 111) (up to sign swap). Placing the extremes at (000, 111) is further ruled out because $\sum_{k=0}^{6}\mathrm{DNL}_k = \mp 3$ LSB with $|\mathrm{DNL}_k| \le 0.5$ LSB forces every transition to satisfy $\mathrm{DNL}_k \le 0$ (or all $\ge 0$), making it impossible to attain both $+0.5$ and $-0.5$ LSB DNL simultaneously. Thus only (000, 110) and (001, 111) work, forcing both $|\mathrm{INL}(000)| \ge 1$ LSB and $|\mathrm{INL}(111)| \ge 1$ LSB (one equals 1 LSB and the other 1.5 LSB). With the output at 000 fixed at zero, any code with $|\mathrm{INL}| = 1.5$ LSB must have $k \ge 3$, leaving at most 4 transitions ($\le 2$ LSB INL swing) between any two such codes, so the combination is impossible.

## Grading notes

Check any candidate characteristic yourself (INL = level − k, DNL = step − 1). Exactly four sequences meet both $\pm 1.5$ LSB INL and $\pm 0.5$ LSB DNL: (1, 2.5, 3, 3.5, 4, 4.5, 5, 5.5), (1.5, 2, 2.5, 3, 3.5, 4, 4.5, 6), (−1, −0.5, 1, 2.5, 4, 5.5, 7, 8.5), and (−1.5, 0, 1.5, 3, 4.5, 6, 7.5, 8) LSB.
+2: a plotted or tabulated characteristic whose extremes are exactly INL ±1.5 LSB and DNL ±0.5 LSB (necessarily one of the four sequences above, with an offset of at least 1 LSB at codes 000 and 111), or a complete analysis showing that it is possible only with such an offset and impossible with zero output at code 000. +1: a correct proof of impossibility under an explicitly stated assumption that the output at 000 is zero (without noting that an offset makes it possible), or a valid characteristic with a slip in the reported INL/DNL values. 0: an unqualified "impossible" backed by the correct per-code counting argument (the zero-start assumption left implicit), or a characteristic that stays within the limits without reaching the extremes. −2 (asserted as fact): a characteristic claimed to meet the specification that violates it (e.g. one starting at 0 LSB and claiming both +1.5 and −1.5 LSB INL with only half-LSB DNL), or DNL and INL confused.
