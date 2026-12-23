# Golden Solution - R363

## Reference answer

The noise decreases monotonically as $R_S$ increases, so $R_S$ should take as much of the voltage budget as possible: $R_S \to V_H/I_D$, with $M_2$'s overdrive made as small as practical (a wide $M_2$). In that limit the load noise current tends to $4kT/R_S = 4kTI_D/V_H$, versus $4kT\gamma\cdot 2I_D/V_H$ for $R_S = 0$: a reduction by $2\gamma$ ($= 4/3$ for $\gamma = 2/3$).

- Input-referred thermal noise: $\overline{V_{n,in}^2} = \dfrac{4kT\gamma}{g_{m1}} + \dfrac{\overline{I_{n,L}^2}}{g_{m1}^2}$, where $M_1$'s term $4kT\gamma/g_{m1}$ and $g_{m1}$ are fixed by $I_D$ and $(W/L)_1$, and the load noise current (from $M_2$ and $R_S$) is $\overline{I_{n,L}^2} = \dfrac{4kT(\gamma g_{m2} + g_{m2}^2R_S)}{(1+g_{m2}R_S)^2}$.
- Let $x = I_DR_S$ ($0 \le x < V_H$), so $|V_{ov2}| = V_H - x$, $g_{m2} = 2I_D/(V_H - x)$, $g_{m2}R_S = 2x/(V_H - x)$, and $1 + g_{m2}R_S = (V_H + x)/(V_H - x)$. Then $\overline{I_{n,L}^2} = 8kTI_D\,\dfrac{\gamma(V_H - x) + 2x}{(V_H + x)^2}$.
- $\dfrac{d}{dx}\left[\dfrac{\gamma V_H + (2-\gamma)x}{(V_H+x)^2}\right] = \dfrac{(2 - 3\gamma)V_H - (2-\gamma)x}{(V_H+x)^3}$, which is $\le 0$ for all $0 \le x < V_H$ whenever $\gamma \ge 2/3$ (for $\gamma = 2/3$, strictly $< 0$ for all $x > 0$): no interior minimum; the noise falls steadily as $x$ (i.e., $R_S$) grows.
- Physical reason: for the same dc drop and current, a resistor's noise current $4kTI/V$ is lower than a saturated transistor's $4kT\gamma\cdot 2I/V_{ov}$ when $2\gamma > 1$. (For $0 < \gamma < 2/3$ the stationary point $x = (2-3\gamma)V_H/(2-\gamma)$ is a noise maximum, not a minimum; the optimum is still at an endpoint: $R_S \to V_H/I_D$ when $\gamma > 1/2$, $R_S = 0$ when $\gamma < 1/2$, and both endpoints are equal when $\gamma = 1/2$.)

## Grading notes

+2: the load-noise expression under the fixed-headroom constraint and the conclusion that $R_S$ should be made as large as the headroom allows ($R_S \to V_H/I_D$, all of $V_H$ across $R_S$ with minimal $M_2$ overdrive), justified by proving monotonic decrease / no interior minimum on $0 \le x < V_H$ (via the derivative or an equivalent monotonicity proof; noting the endpoint reduction factor $2\gamma = 4/3$ is helpful confirmation). +1: correct conclusion ($R_S \to V_H/I_D$) with only the endpoint comparison ($4kTI_D/V_H$ vs $8kT\gamma I_D/V_H$) and no proof that intermediate values are not better, or a minor algebra slip in an otherwise sound derivation. 0: correct load-noise and headroom setup, but the optimization is left unfinished or inconclusive. -2 (asserted as fact): $R_S = 0$ claimed optimal, an interior optimum asserted for $\gamma = 2/3$ (e.g., $R_S = 1/g_{m2}$), or the conclusion that $R_S$ does not affect the noise.
