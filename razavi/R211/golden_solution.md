# Golden Solution - R211

## Reference answer

$$
A_{DM}=-g_mR_D\frac{R_P}{R_P+R_D+1/g_{m3}},\qquad
A_{CM}=0,\qquad \mathrm{CMRR}=\infty .
$$

An ideal tail forces $i_1+i_2=0$, and a matched pair has $i_1=i_2$ under common-mode drive. Both currents are therefore zero. The cascode gates are fixed and $R_P$ joins nodes above the input pair, so there is no common-to-differential conversion.

With differential drive, the current in $R_P$ diverts part of $i_1$ from $M_3$. When $R_P\gg R_D+1/g_{m3}$, the gain approaches $-g_mR_D$.

## Grading notes

- +2: Correct differential gain or its large-$R_P$ limit, zero common-mode gain, and infinite CMRR, with the matched-pair and ideal-tail reasoning.
- +1: Correct common-mode results and a minor differential-gain slip.
- 0: Correct differential gain with common-mode gain undetermined.
- -2 (asserted as fact): Nonzero common-mode conversion, such as $R_D/R_P$ by analogy with a resistor to the tail, or halving or doubling the differential gain.
