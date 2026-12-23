# Golden Solution - A277

## Reference answer

With all $W/L$ ratios, $C_c$, $C_L$, and supply voltages $V_{DD}, V_{SS}$ fixed in strong-inversion saturation (neglecting the small $\lambda V_{DS}$ factor in $g_m$ and $g_{ds}$), every branch current scales proportionally with $I_B$. Defining the dimensionless ratio $x = I_B/(10\ \mu\mathrm{A})$, all seven normalized curves are straight lines passing through $1$ at $I_B = 10\ \mu\mathrm{A}$ ($x = 1$):

| Quantity | Normalized law | Slope (decades/decade) | at 100 µA ($x = 10$) | at 1000 µA ($x = 100$) |
|---|---|---|---|---|
| $A_v(0)$ | $x^{-1}$ | −1 | 0.1 | 0.01 |
| $\mathrm{GB}$ | $x^{1/2}$ | +1/2 | 3.16 | 10 |
| $P_{diss}$ | $x$ | +1 | 10 | 100 |
| $\mathrm{SR}$ | $x$ | +1 | 10 | 100 |
| $R_{out}$ | $x^{-1}$ | −1 | 0.1 | 0.01 |
| $\lvert p_1\rvert$ | $x^{3/2}$ | +3/2 | 31.6 | 1000 |
| $z$ | $x^{1/2}$ | +1/2 | 3.16 | 10 |

![Log–log plot of seven normalized two-stage op-amp quantities versus bias current IB from 10 to 1000 µA, showing four straight lines of slopes −1, +1/2, +1, and +3/2 through (10 µA, 1)](/q/A277/solution-curves.svg)

Basis: $g_m = \sqrt{2K'(W/L)I_D} \propto I_B^{1/2}$ and $g_{ds} = \lambda I_D \propto I_B$, giving $A_v(0) = \dfrac{g_{m1}g_{m6}}{(g_{ds2}+g_{ds4})(g_{ds6}+g_{ds7})} \propto I_B^{-1}$, $\mathrm{GB} = g_{m1}/C_c \propto I_B^{1/2}$, $P_{diss} = (V_{DD} - V_{SS})(k_1 + k_2 + k_{\mathrm{bias}})I_B \propto I_B$ (with $k_{\mathrm{bias}} = 0$ if only M5 and M6/M7 are counted), $\mathrm{SR} = k_1I_B/C_c \propto I_B$ (and likewise $\propto I_B$ if output-stage limited by $I_7$), $R_{out} = 1/(g_{ds6} + g_{ds7}) \propto I_B^{-1}$, $|p_1| \approx \mathrm{GB}/A_v(0) = \dfrac{(g_{ds2}+g_{ds4})(g_{ds6}+g_{ds7})}{g_{m6}C_c} \propto I_B^{3/2}$ (under the Miller dominant-pole approximation $g_{m6}R_{out} \gg 1$), and $z = g_{m6}/C_c \propto I_B^{1/2}$. Three pairs coincide on the plot: $A_v(0)$ with $R_{out}$, $\mathrm{GB}$ with $z$, and $P_{diss}$ with $\mathrm{SR}$. Over 10–1000 µA, $|p_1|$ spans the upper half of the requested vertical range ($1$ to $10^3$, reaching the top limit $10^3$), while $A_v(0)$ and $R_{out}$ end at $10^{-2}$.

## Grading notes

+2: all seven slopes right ($-1, +1/2, +1, +1, -1, +3/2, +1/2$) plotted as straight lines through $1$ at $I_B = 10\ \mu\mathrm{A}$ on the $10\text{–}1000\ \mu\mathrm{A}$ by $10^{-3}\text{–}10^{+3}$ log–log grid, with the normalized end values at $1000\ \mu\mathrm{A}$ ($0.01, 10, 100, 100, 0.01, 1000, 10$) correct or clearly readable from the plot. +1: one slope wrong, or all seven slopes right with minor end-value/plotting omissions (e.g. missing explicit end values or unplotted lines). 0: three to five slopes right. −1: only one or two slopes right without asserting a fundamental scaling misconception below. −2 (asserted as fact): $A_v(0)$ claimed to increase with current, $\mathrm{GB} \propto I_B$, or $|p_1| \propto I_B$ (ignoring the gain drop), affecting several curves.
