# Golden solution - R249

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, take all three bulks grounded (so body effect only raises $V_{TH3}(V_X)\ge V_{TH0}=0.7\ \mathrm{V}$), and neglect channel-length modulation ($\lambda=0$) for the closed-form expression. $M_3$ stays off and the two node-voltage curves coincide:
$$
V_X=V_Y=
\begin{cases}
V_{DD},&V_{DD}\le V_{TH0},\\
V_{TH0}+\dfrac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1}{\beta R_1},&V_{DD}>V_{TH0},
\end{cases}
\qquad V_{TH0}=0.7\ \mathrm{V}.
$$
If $M_3$ conducts, $V_Y>V_X$, so $M_1$ is saturated and draws at least as much current as $M_2$ ($I_{D1}=I_{D2}$ at $\lambda=0$). The two node equations would then give $I_{D3}=(V_X-V_Y)/R_1<0$, which rules out conduction. With $M_3$ off, $M_1$ cannot be in triode because a smaller $V_Y$ would require a larger current through its load resistor. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) still keeps $M_3$ strictly off and $V_X=V_Y$ identically, only lowering the conducting voltage slightly (for $\beta R_1=10\ \mathrm{V}^{-1}$ at $V_{DD}=3\ \mathrm{V}$, $1.257\ \mathrm{V}$ instead of $1.286\ \mathrm{V}$).

![Coincident node voltages versus the supply](/q/R249/solution-voltages.svg)

## Grading notes

- +2: Shows $M_3$ off and $V_X=V_Y$, with slope one below $0.7\ \mathrm{V}$ and a slower rise above it. Gives a valid reason for zero $M_3$ current.
- +1: Correct curves without explaining why $M_3$ is off.
- 0: Assumes a small nonzero $M_3$ current but gives otherwise similar curves.
- -2 (asserted as fact): Claims significant $M_3$ current separates $V_X$ and $V_Y$, clamps $V_X$ near $V_{DD}-V_{TH}$, or puts $M_1$ in triode.
