# Golden Solution - R210

## Reference answer

Here $A_{CM}$ is common-mode input to differential output. KCL at the tail forces the parasitic current to return through only the left drain, so it creates a differential output.

$$
D=1+g_mR_D+2g_mR_P,\qquad
A_{DM}=-\frac{g_mR_D(1+2g_mR_P)}{D},
\quad A_{CM}=\frac{2g_mR_D}{D},
\quad \mathrm{CMRR}=\left|\frac{A_{DM}}{A_{CM}}\right|=\frac{1+2g_mR_P}{2}.
$$

If $2g_mR_P\gg1+g_mR_D$, the three quantities approach $-g_mR_D$, $R_D/R_P$, and $g_mR_P$, respectively.

## Grading notes

The three results have roughly equal weight.

- +2: Correct differential gain, nonzero common-to-differential gain, and CMRR, using the exact expressions or the large-$R_P$ limits.
- +1: Correct leading-order approach with a factor-of-two slip in common-mode gain or CMRR.
- 0: Differential gain correct and common-mode mechanism identified, with its gain wrong.
- -2 (asserted as fact): Zero common-mode conversion or infinite CMRR, treats $R_P$ as simply in parallel with $R_D$, or halves the differential gain.
