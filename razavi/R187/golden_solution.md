# Golden Solution - R187

## Reference answer

With a constant tail current and saturated PMOS loads, the output is an inverting S-curve centered at $V_{in1}=1.5$ V. Let $R=R_1=R_2$ and $d=V_{in1}-V_{in2}$.

- Midpoint bias gives $V_N=(V_X+V_Y)/2$ and each saturated PMOS supplies $I_{SS}/2$. Therefore $V_N$ is constant and $V_{out}=-R(I_{D1}-I_{D2})$.
- At the center, $dV_{out}/dd=-g_{m1}R$, where $g_{m1}=\sqrt{\beta_n I_{SS}}$.
- If the sweep reaches $|d|=\sqrt{2I_{SS}/\beta_n}$ with sufficient headroom and $I_{SS}R/2\le |V_{THP}|$, the end levels are $+I_{SS}R$ at low $V_{in1}$ and $-I_{SS}R$ at high $V_{in1}$. If the high-side PMOS enters triode, its reduced current gives a smaller swing.

![Inverting transfer curves for two midpoint-load resistance examples](/q/R187/solution-transfer.svg)

## Grading notes

- +2: Inverting S-curve with levels $\pm I_{SS}R_1$ or the stated triode limit, slope $-g_{m1}R_1$, and constant output common mode from midpoint bias in saturation.
- +1: Correct shape with a factor-of-two error in the levels or slope.
- 0: Shape only.
- -2 (asserted as fact): Plain diode-connected PMOS loads (gain $g_{m1}/g_{m3}$), a non-inverting curve, or outputs that reach the rails.
