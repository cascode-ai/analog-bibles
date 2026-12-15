# Golden Solution - R307

## Reference answer

### Very low frequency

With $C_1,C_2$ open, $M_1$ is diode-connected and the source of $M_2$ (node X) sees $R_X=(1/g_{m1})\parallel r_{O1}$. The gate of $M_3$ is at AC ground. For current $i_2$ from the output to X, KCL gives $i_2=V_X/R_X=-V_{out}/r_{O3}$. Substituting into $i_2=g_{m2}(V_{in}-V_X)+(V_{out}-V_X)/r_{O2}$ yields

$$A_{v,low}=-\frac{g_{m2}r_{O3}}{1+r_{O3}/r_{O2}+(g_{m2}+1/r_{O2})R_X}.$$

### Very high frequency

$C_1$ grounds the gate of $M_1$. $C_2$ connects the gate of $M_3$ to X. Let $G_X=1/R_X'$ with $R_X'=r_{O1}\parallel R_1\parallel R_2$. Then $i_2=G_X V_X$ and $i_2+g_{m3}V_X+V_{out}/r_{O3}=0$. Using the same expression for $i_2$ gives

$$A_{v,high}=-\frac{g_{m2}r_{O3}(g_{m3}+G_X)}{g_{m2}+G_X+[1+r_{O3}(g_{m3}+G_X)]/r_{O2}}.$$

When the term proportional to $1/r_{O2}$ is negligible in this denominator, $A_{v,high}\approx -g_{m2}r_{O3}(1+g_{m3}R_X')/(1+g_{m2}R_X')$.

## Grading notes

- +2 for the low-frequency gain with diode-connected $M_1$ giving $R_X=(1/g_{m1})\parallel r_{O1}$ and load $r_{O3}$, and the high-frequency gain with $R_X'=r_{O1}\parallel R_1\parallel R_2$ and the contribution of $M_3$ driven at X through $C_2$. Exact or clearly justified approximate forms are accepted.
- +1 if both limits are otherwise correct but the high-frequency $M_3$ contribution or the change in source degeneration is omitted.
- 0 if only one limit is correct. This includes the right low-frequency result with a wrong high-frequency result from connecting $C_2$ to the output.
- −2 for treating $M_1$ as a current source at low frequency, treating $M_3$ as diode-connected, or misreading the circuit in a way that also makes the low-frequency gain wrong.
