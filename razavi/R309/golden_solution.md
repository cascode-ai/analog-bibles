# Golden Solution - R309

## Reference answer

Take $V_{in}=V_{G1}-V_{G2}$ and $V_{out}=V_{D6}-V_{D5}$. The two gains are

$$A_{v,low}=-g_{m1}R_2,\qquad
A_{v,high}=-g_{m1}R_2\,\frac{R_1}{R_1+2/g_{m5}}.$$

The midpoint of the two $R_2$ resistors is a differential virtual ground. Thus $C_2$ carries no differential current and each output sees $R_2$.

The bridge terminals have opposite voltages, so the left half circuit sees $Z_b=(R_1+1/(sC_1))/2$. The fraction of $M_1$'s signal current flowing through $M_6$ is

$$\frac{Z_b}{Z_b+1/g_{m5}},\qquad g_{m6}=g_{m5}.$$

The differential output is twice the left output. The gain limits follow from $Z_b\to\infty$ and $Z_b\to R_1/2$.

## Grading notes

- +2 for both gain limits (signed or magnitude), identifying the $R_2$ midpoint as a differential virtual ground so $C_2$ is irrelevant to differential gain, and the diversion through $R_1/2$ per side at high frequency.
- +1 if both gain values are correct but the reasoning about $C_2$ is wrong or missing, or if $R_1$ is used instead of $R_1/2$ per side through a slip.
- 0 if one limit is correct.
- −2 for treating the PMOS loads as diode-connected or as setting the gain, assuming $C_2$ changes the differential gain, or asserting a high-frequency gain magnitude of zero or unchanged $g_{m1}R_2$.
