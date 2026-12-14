# Golden Solution - G023

## Reference answer

Use $V_{ov}=V_{GS}-0.6\ \mathrm V$, $K=(k'/2)(W/L)=0.970\ \mathrm{mA/V^2}$ and $V_c=\mathcal E_c L=15\ \mathrm V$. The triode square-law current is $I_0(V_{DS})=K(2V_{ov}V_{DS}-V_{DS}^2)$. With velocity saturation, the drain-end field reaches $\mathcal E_c$ at $V_{DS(act)}=V_cV_{ov}/(V_c+V_{ov})$. The plateaus are flat because $\lambda=0$.

$$
I_D =
\begin{cases}
I_0(V_{DS}), & 0\le V_{DS}<V_{ov},\\
KV_{ov}^2, & V_{DS}\ge V_{ov}
\end{cases}
\quad\text{(square law)}
$$

$$
I_D =
\begin{cases}
\displaystyle\frac{I_0(V_{DS})}{1+V_{DS}/V_c}, & 0\le V_{DS}<V_{DS(act)},\\[3pt]
\displaystyle\frac{KV_{ov}^2}{1+V_{ov}/V_c}, & V_{DS}\ge V_{DS(act)}
\end{cases}
\quad\text{(velocity saturation)}
$$

| $V_{GS}$ (V) | Square-law onset (V) | Square-law plateau (mA) | Velocity-saturation onset (V) | Velocity-saturation plateau (mA) | Reduction |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3896 | 0.1512 | 2.6% |
| 2 | 1.4 | 1.901 | 1.2805 | 1.739 | 8.5% |
| 3 | 2.4 | 5.587 | 2.0690 | 4.817 | 13.8% |

Velocity saturation brings the onset forward. The relative plateau-current reduction grows with gate bias, from 2.6% to 13.8%.

![Drain current at the three gate biases. Solid and dashed curves show the velocity-saturation and square-law models. Filled and open markers locate their respective saturation onsets.](/q/G023/solution-curves.svg)

## Grading notes

- +2: Correct curves and trends for both models, with the onsets and plateau currents within ±5% of the table. Recognize that velocity saturation lowers current and the relative plateau reduction grows with overdrive. Wording used to describe the size of the reduction does not affect the score.
- +1: Correct comparison with one arithmetic slip, or correct plateau values without discussion of the triode region.
- 0: Correct square-law curves, with velocity-saturation currents missing or off by more than 10%.
- -2 (asserted as fact): Velocity saturation raises the current, reduces this device's plateau current by more than 30%, or produces a rising plateau at $\lambda=0$.
