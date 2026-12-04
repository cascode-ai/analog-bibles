# Golden solution - R220

## Reference answer

$$\frac{V_X-V_Y}{2V_{in1}}=-g_m(R_D\parallel r_O).$$

With only the left gate driven by $v_{in}=V_{in1}$, the source impedance of $M_2$ is $R_S=(R_D+r_O)/(1+g_mr_O)$. The degenerated common-source stage gives $v_X/v_{in}=-g_m(R_D\parallel r_O)/2$ and the common-gate stage gives $v_Y/v_{in}=+g_m(R_D\parallel r_O)/2$. Driving the right gate alone by $-v_{in}$ gives the same pair of output increments. Adding the two cases gives the stated gain.

## Grading notes

- +2: Gives $R_S=(R_D+r_O)/(1+g_mr_O)$, the two partial gains $\mp g_m(R_D\parallel r_O)/2$ or equivalent expressions, and the final gain $-g_m(R_D\parallel r_O)$.
- +1: Correct final gain with one intermediate step sketched or a small intermediate error that is corrected.
- 0: Correct gain obtained using only the half-circuit method.
- -2 (asserted as fact): Uses $R_S=1/g_m$ despite finite $r_O$ and consequently gives an incorrect gain, or gives half the correct differential gain magnitude.
