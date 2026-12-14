# Golden Solution - G025

## Reference answer

With $V_{SB}=0$, let $V_{ov}=V_{GS}-0.6\ \mathrm V$, $K=(k'/2)(W/L)=0.970\ \mathrm{mA/V^2}$, and $V_c=\mathcal E_cL=0.750\ \mathrm V$. The plateaus are flat because $\lambda=0$.

### Square law

$$
I_D =
\begin{cases}
K(2V_{ov}V_{DS}-V_{DS}^2), & 0\le V_{DS}<V_{ov},\\
KV_{ov}^2, & V_{DS}\ge V_{ov}.
\end{cases}
$$

### Velocity saturation

The drift speed reaches its cap $v_{scl}=\mu_n\mathcal E_c/2$ when the drain-end field reaches $\mathcal E_c$.

$$
V_{DS(act)}=\frac{V_{ov}V_c}{V_{ov}+V_c},\qquad
I_D =
\begin{cases}
\displaystyle\frac{K(2V_{ov}V_{DS}-V_{DS}^2)}{1+V_{DS}/V_c}, & 0\le V_{DS}<V_{DS(act)},\\[4pt]
\displaystyle\frac{KV_{ov}^2}{1+V_{ov}/V_c}, & V_{DS}\ge V_{DS(act)}.
\end{cases}
$$

| $V_{GS}$ (V) | Square-law onset (V) | Square-law plateau (mA) | Velocity-saturation onset (V) | Velocity-saturation plateau (mA) | Reduction |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.2609 | 0.1012 | 34.8% |
| 2 | 1.4 | 1.901 | 0.4884 | 0.6632 | 65.1% |
| 3 | 2.4 | 5.587 | 0.5714 | 1.33 | 76.2% |

Velocity saturation lowers the onset voltage and plateau current. The relative current reduction increases with gate overdrive.

![Drain current versus drain–source voltage at three gate biases. Solid curves include velocity saturation. Circles mark the saturation onsets.](/q/G025/solution-curves.svg)

## Grading notes

- +2: Correct curves for both models, including the critical-field onsets and plateau currents within ±5% of the table. Recognize the substantial current reduction and its growth with overdrive.
- +1: Correct trends with one minor numerical or sketching error, such as one misplaced transition.
- 0: Square-law curves correct, with velocity-saturation results missing or off by more than 20%.
- -2 (asserted as fact): Velocity saturation increases current, the effect is negligible here, or the large-overdrive limit is used as the exact current at these biases.
