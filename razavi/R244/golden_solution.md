# Golden Solution - R244

## Reference answer

The curves coincide and $I_{R2}=0$ for any positive $R_2$. For conducting devices, the difference of the two node equations gives $(V_Y-V_X)(1/R_1+2/R_2)=I_{D2}-I_{D1}$. Saturation gives equal currents. Triode operation of $M_1$ would give $V_Y<V_X$ and $I_{D1}<I_{D2}$, which violate the difference equation.

$$
V_X=V_Y=
\begin{cases}
V_{DD},&0\le V_{DD}\le V_{TH},\\[2pt]
V_{TH}+\dfrac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}-1}{\beta R_1},&V_{TH}<V_{DD}\le 3\ \mathrm{V},
\end{cases}
\qquad V_{TH}=0.7\ \mathrm{V}.
$$

With $I_{R2}=0$, the on-state equation is $(V_{DD}-V_X)/R_1=\beta(V_X-V_{TH})^2/2$. The slope is 1 at 0.7 V and then gradually decreases.

![Both node voltages versus supply voltage, with coincident curves](/q/R244/solution-node-voltages.svg)

## Grading notes

- +2: Both curves coincide with zero current through $R_2$. They equal $V_{DD}$ up to 0.7 V and follow the slowly rising diode curve above.
- +1: Correct conclusion with a loose description of the curve shape.
- 0: Correct $V_X$ but a small unexplained difference between $V_Y$ and $V_X$.
- -2 (if asserted as fact): A nonzero current in $R_2$ making $V_Y$ substantially lower or higher than $V_X$, $M_1$ in triode, or $V_Y$ approaching zero.
