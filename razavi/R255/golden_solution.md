# Golden Solution - R255

## Reference answer

Assume identical NMOS devices ($M_1=M_2$) with $\beta=\mu_n C_{ox}(W/L)$, grounded bulks ($V_{TH}=0.7\ \mathrm{V}$), default $V_{DD}=3\ \mathrm{V}$, $I_{REF}\ge0$, and neglect Table 2.1 channel-length modulation ($\lambda=0$) for the first-order sketch. At $I_{REF}=0$ the resistor path biases both devices, so $V_{TH}<V_X<V_Y<V_{DD}$. Put $u=V_X-V_{TH}$. The two node equations for the whole sweep are
$$I_{REF}+\frac{V_Y-V_X}{R_2}=\frac{\beta u^2}{2},\qquad
\frac{V_{DD}-V_Y}{R_1}=I_{D1}+\frac{V_Y-V_X}{R_2}.$$
Use $I_{D1}=\beta u^2/2$ for $V_Y\ge u$, and $I_{D1}=\beta(uV_Y-V_Y^2/2)$ for $0\le V_Y<u$.

$V_X$ rises. While $M_1$ is saturated, $V_Y$ falls for $\beta uR_2>1$ and rises for $\beta uR_2<1$. The curves cross at $V_{DD}-R_1I_{REF}=V_{TH}+\sqrt{2I_{REF}/\beta}$, where $R_2$ carries no current. The triode range begins at $V_Y=u$. In the formal ideal-source limit $V_Y$ approaches $1/(\beta R_2)$ from the side on which it enters triode. Including Table 2.1 $\lambda=0.1\ \mathrm{V}^{-1}$ or unequal sizes ($\beta_1\ne\beta_2$) causes only minor quantitative shifts without changing the qualitative shape.

![Piecewise node voltage curves V_X and V_Y](/q/R255/solution-node-voltages.svg)

## Grading notes

- +2: Self-bias at zero reference current, rising $V_X$, correct parameter-dependent $V_Y$ trend (including the usual falling case), crossing at zero $R_2$ current or a clearly implied crossing, and the triode approach to $1/(\beta R_2)$.
- +1: Correct trends and crossing, with the triode behavior missing.
- 0: Correct $V_X$ but uses $V_Y=V_{DD}-R_1I_{REF}$ across the sweep without the crossing.
- -2 (if asserted as fact): Claims that $V_Y$ generally rises without the parameter condition, the nodes always coincide, or there is no current and $V_X$ is undefined at zero reference.
