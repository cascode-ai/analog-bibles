# Golden Solution - A395

## Reference answer

Loop gain $LG \approx +22.7$ (with $g_{ds}$ included and the tail node treated as an approximate ac ground), $LG = +25$ if output conductances are neglected, or $LG \approx +22.0$ from exact single-break nodal analysis including tail-node coupling through M1–M2. In all cases $LG \gg +1$, so the balanced operating point is unstable and the stage is bistable (exhibits internal hysteresis).

- **Balanced bias currents**: At $v_{i1} = v_{i2}$, symmetry gives $i_1 = i_2 = i_5/2 = 10\ \mu\mathrm{A}$ and $v_{o1} = v_{o2}$. Because M6 shares both $V_{SG}$ and $V_{SD}$ with M3 (and M7 with M4) at balance, with $(W/L)_6/(W/L)_3 = 10/2 = 5$, we have $i_6 = 5i_3$ and $i_7 = 5i_4$. By symmetry $i_3 = i_4$, so KCL at $v_{o1}$ gives $i_1 = i_3 + i_7 = 6i_3$:
  $$i_3 = i_4 = \frac{10}{6}\ \mu\mathrm{A} = \frac{5}{3}\ \mu\mathrm{A} \approx 1.67\ \mu\mathrm{A}, \qquad i_6 = i_7 = \frac{50}{6}\ \mu\mathrm{A} = \frac{25}{3}\ \mu\mathrm{A} \approx 8.33\ \mu\mathrm{A}.$$
- **Small-signal parameters** (from unrounded currents, $g_m = \sqrt{2K'(W/L)I_D}$, $g_{ds} = \lambda I_D$):
  $$g_{m3} = g_{m4} = \sqrt{2(50)(2)(5/3)}\ \mu\mathrm{S} = 18.26\ \mu\mathrm{S}, \qquad g_{m6} = g_{m7} = \sqrt{2(50)(10)(25/3)}\ \mu\mathrm{S} = 91.29\ \mu\mathrm{S},$$
  $$g_{ds3} = g_{ds4} = 0.083\ \mu\mathrm{S}, \qquad g_{ds6} = g_{ds7} = 0.417\ \mu\mathrm{S}, \qquad g_{ds1} = g_{ds2} = 0.400\ \mu\mathrm{S}.$$
- **Loop gain (breaking at M6's gate)**: A positive test voltage $+v_t$ at M6's gate lowers $V_{SG6}$ and changes the current M6 sources into $v_{o2}$ by $-g_{m6}v_t$. Treating the tail node as an approximate ac ground, the conductance at $v_{o2}$ is $G_2 = g_{m4} + g_{ds4} + g_{ds6} + g_{ds2} = 18.26 + 0.083 + 0.417 + 0.400 = 19.16\ \mu\mathrm{S}$ (and $G_1 = G_2$ by symmetry). Each half-stage is **inverting**:
  $$\frac{v_{o2}}{v_t} = -\frac{g_{m6}}{G_2} = -\frac{91.29}{19.16} \approx -4.765, \qquad \frac{v_{o1}}{v_{o2}} = -\frac{g_{m7}}{G_1} \approx -4.765.$$
  The two inversions cancel to give positive feedback:
  $$LG = \frac{v_{o1}}{v_t} = \frac{g_{m6}g_{m7}}{G_1G_2} = (-4.765)^2 \approx +22.7.$$
- **Neglecting output conductances** ($g_{ds} = 0$): $G_1 \approx g_{m3}$, $G_2 \approx g_{m4}$, and $g_{m6}/g_{m3} = g_{m7}/g_{m4} = \sqrt{5 \cdot 5} = 5$, so
  $$LG = \frac{g_{m6}g_{m7}}{g_{m3}g_{m4}} = 5^2 = +25.$$
- **Note on exact tail-node coupling**: Under a single-point break at M6's gate, $|v_{o1}| \neq |v_{o2}|$, so the tail node shifts slightly and M1–M2 couples $v_{o1}$ and $v_{o2}$ through $g_{ds1}/2 = 0.200\ \mu\mathrm{S}$. Solving the full three-node small-signal circuit yields $LG_{\text{exact}} \approx +22.0$ (within $3.1\%$ of $+22.7$, insensitive to $g_{ds5}$).

## Grading notes

- **+2**: Positive loop gain in the range $22\text{–}25$ (e.g., $+22.7$ with $g_{ds}$ and an ac-grounded tail node, $+22.0$ with exact tail-node coupling, or $+25$ neglecting $g_{ds}$), with the balanced currents ($i_3 = i_4 \approx 1.67\ \mu\mathrm{A}$, $i_6 = i_7 \approx 8.33\ \mu\mathrm{A}$), the two-stage loop-gain form $(g_{m6}/G_2)(g_{m7}/G_1)$ (or $(g_{m6}/g_{m4})(g_{m7}/g_{m3})$ neglecting $g_{ds}$), and correct positive-feedback polarity (two inverting halves canceling).
- **+1**: Correct two-stage loop-gain form and positive sign, but with an incorrect DC current split (such as taking $i_3 = 10\ \mu\mathrm{A}$ and $i_6 = 50\ \mu\mathrm{A}$, which still gives $25$ without $g_{ds}$ or $\approx 21.6$ with $g_{ds}$), a minor arithmetic slip, or a minor polarity error in describing an intermediate half-stage while arriving at the right positive loop gain.
- **0**: Identified the small-signal M6–M7 positive-feedback loop and computed a single half-stage transconductance-to-conductance gain ($g_{m6}/G_2 \approx 4.77$ or $g_{m6}/g_{m4} = 5$, i.e., half the loop rather than the full two-transistor product), or omitted key steps leaving the result incomplete.
- **−2** (asserted as fact): Claimed the loop gain is below $1$ (no hysteresis), treated the M6–M7 loop as negative feedback, or simply asserted the bare aspect ratio $(W/L)_6/(W/L)_3 = 5$ as the loop gain without small-signal loop-gain analysis.
