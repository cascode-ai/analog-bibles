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

Graded on the −2 to +2 scale (with 0 as the midpoint). Because $A_{DM}$, $A_{CM}$, and $\mathrm{CMRR} = |A_{DM}/A_{CM}|$ are coupled (and the large-$R_P$ limit $A_{DM} \approx -g_mR_D$ coincides with the defect-free pair), the three results are not scored as independent additive parts; fundamental physical errors listed under −2 override partial results.

- +2: Correct differential gain, nonzero common-to-differential gain, and CMRR, using either the exact expressions or the large-$R_P$ limits (either consistent output-polarity sign convention is accepted).
- +1: Two of the three results correct with the third missing or containing an algebra slip (for example, $A_{DM}$ and $A_{CM}$ correct with CMRR omitted or miscomputed), or a correct leading-order analysis with a factor-of-two slip in $A_{CM}$ (and the resulting CMRR) or in CMRR alone.
- 0: Only one of the three results correct (for example, $A_{DM}$ correct and the common-mode conversion mechanism identified, while $A_{CM}$ and CMRR are wrong or omitted), outside the +1 cases and without asserting any of the errors listed under −2.
- −2 (asserted as fact): Zero common-mode conversion or infinite CMRR (claiming the ideal tail prevents common-mode conversion despite $R_P$), treating $R_P$ as simply in parallel with $R_D$, halving the differential gain (for example, taking only a single drain's output swing, $-g_mR_D/2$), or wrong expressions for all three results.
