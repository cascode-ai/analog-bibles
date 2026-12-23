# Golden Solution - A198

## Reference answer

$R_{in} = \dfrac{2}{g_{ds} + g_m(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})} = \dfrac{2r_{ds}}{1+g_mr_{ds}(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})} \approx \dfrac{2}{g_m(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})}$, with $g_m = g_{m1} = g_{m2}$ and $r_{ds} = 1/g_{ds} = r_{ds1} = r_{ds2}$.

- Inverter: $v_C = -A v_{in}$ with $A = (g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})$; the dc battery $V_{DC}$ is an ac short, so M2's gate follows $v_C$.
- Common source node S (tail current constant since $r_{ds5}$ is ignored, i.e., $g_{ds5} = 0$): defining $i_{D1}, i_{D2}$ as the source-to-drain small-signal currents of p-channel M1, M2, $i_{D1}+i_{D2} = 0$ with $i_{D1} = g_{m1}v_S + g_{ds1}(v_S - v_{in})$ and $i_{D2} = g_{m2}(v_S - v_C) + g_{ds2}v_S$ $\Rightarrow$ $v_S = v_{in}\dfrac{g_{ds1} - g_{m2}A}{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}}$.
- Input current: M1 injects $i_{D1}$ into the input node while the inverter gates draw zero current, so the test source supplies $i_{in} = -i_{D1} = g_{ds1}v_{in} - (g_{m1}+g_{ds1})v_S$. In general, $R_{in} = \dfrac{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}}{g_{ds1}(g_{m2}+g_{ds2}) + g_{m2}A(g_{m1}+g_{ds1})}$, which reduces to the expression above for identical M1, M2 (factor $g_m + g_{ds}$ cancels).
- Interpretation: a rise in $v_{in}$ makes the inverter pull M2's gate down, steering tail current from M1 to M2, so M1 injects less current into the input node and the input source must supply a larger $i_{in} = -i_{D1}$. This is shunt negative feedback whose open-circuit loop gain $T = g_mr_{ds}A$ divides the open-loop input resistance $R_{in,\text{ol}} = 2r_{ds}$ by $1 + T$.

## Grading notes

+2: exact expression equivalent to the reference (general or identical-device form, simplified or not) with the inverter gain $(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})$; the high-loop-gain approximation $2/[g_m(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})]$ is welcome but not required, since the question asks only for the exact expression. +1: correct approximate result $2/[g_m(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})]$ with an incomplete exact form (for example, dropping the $1$ in the denominator or neglecting $r_{ds1}, r_{ds2}$ prematurely). 0: the exact form with a factor-2 slip (method right), or method right (feedback recognized) but only one inverter transistor counted (e.g., $g_{m3}r_{ds3}$ or $g_{m4}r_{ds4}$ only). −2 (asserted as fact): feedback missed (e.g., $R_{in} \approx 1/g_{m1}$, $r_{ds1}$, or $2r_{ds}$), positive feedback claimed, or the common source node treated as ac ground.
