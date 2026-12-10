# Golden Solution - R245

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical grounded-source/bulk NMOS devices, and use the first-order square-law model neglecting channel-length modulation ($\lambda=0$). Below turn-on, X is the resistor-divider output and Y follows the supply. After turn-on both voltages rise with decreasing slopes, and the slopes are continuous at the boundary. If $V_{\mathrm{on}}\ge3$ V, only the divider and supply-following segments appear up to the textbook default $V_{DD}=3$ V.

$$
a=1+\frac{R_1}{R_2},\qquad V_{\mathrm{on}}=aV_{TH},
\qquad
V_X=
\begin{cases}
V_{DD}/a,&V_{DD}\le V_{\mathrm{on}},\\[2pt]
V_{TH}+\dfrac{\sqrt{a^2+2\beta R_1(V_{DD}-V_{\mathrm{on}})}-a}{\beta R_1},
&V_{DD}>V_{\mathrm{on}} ,
\end{cases}
\qquad V_Y=aV_X .
$$

If Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ is retained, $V_Y>V_X$ gives $I_{D1}>I_{D2}$ above turn-on, so $V_X<V_Y<aV_X$ while $M_1$ still stays saturated throughout.

![Supply sweep of the two node voltages](/q/R245/solution-voltage-sweep.svg)

## Grading notes

- +2: Correct divider and supply-following segments up to $V_{TH}(1+R_1/R_2)$. Above turn-on, $V_X$ rises from 0.7 V and $V_Y=(1+R_1/R_2)V_X$. Accept an equivalent explanation that $M_1$ draws less than the left $R_1$ current, so $V_Y>V_X$.
- +1: Correct regions and ordering $V_Y>V_X$, with the quantitative relation missing.
- 0: Correct off region, with $V_Y=V_X$ claimed for the on region.
- -2 (asserted as fact): $V_Y<V_X$, $R_2$ connected to $V_{DD}$ or Y, or turn-on at $V_{DD}=0.7$ V.
