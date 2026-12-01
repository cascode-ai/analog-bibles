# Golden Solution - G025

## Reference answer

Let $V_{ov}=V_{GS}-V_{t0}$ and $K=\tfrac{k'}2(W/L)=0.970\ \mathrm{mA/V^2}$. Here $\mathcal E_cL=0.750\ \mathrm V$. For each gate voltage, use the rising branch up to its saturation onset and the constant branch thereafter ($\lambda=0$).

### Square law

The saturation onset is $V_{DS}=V_{ov}$.

$$
I_D =
\begin{cases}
K(2V_{ov}V_{DS}-V_{DS}^2), & 0\le V_{DS}<V_{ov},\\
KV_{ov}^2, & V_{DS}\ge V_{ov}.
\end{cases}
$$

### With velocity saturation

The saturation onset is $V_{DS(act)}=\mathcal E_cL\bigl(\sqrt{1+2V_{ov}/(\mathcal E_cL)}-1\bigr)$.

$$
I_D =
\begin{cases}
\displaystyle\frac{K(2V_{ov}V_{DS}-V_{DS}^2)}{1+V_{DS}/(\mathcal E_cL)}, & 0\le V_{DS}<V_{DS(act)},\\
KV_{DS(act)}^2, & V_{DS}\ge V_{DS(act)}.
\end{cases}
$$

### Comparison

| $V_{GS}$ (V) | Square-law onset (V) | Square-law plateau (mA) | Onset with velocity saturation (V) | Plateau with velocity saturation (mA) |
|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3282 | 0.1045 |
| 2 | 1.4 | 1.901 | 0.8817 | 0.7541 |
| 3 | 2.4 | 5.587 | 1.290 | 1.615 |

Velocity saturation shifts the onset to lower $V_{DS}$ and reduces the plateau currents by about 33%, 60%, and 71% as $V_{GS}$ increases.

![Drain current versus drain–source voltage from 0 to 3 V, with both models at each of the three gate voltages](/q/G025/solution-curves.svg)

## Grading notes

- +2. Correct square-law and velocity-saturation curves, with the plateau currents and velocity-saturation onset voltages within ±5% of the tabulated values. Show that velocity saturation has a large effect and that the relative reduction increases with overdrive. The more even spacing of the plateau currents is optional.
- +1. Correct trends using the first-order estimate $I_D\approx KV_{ov}^2/(1+V_{ov}/(\mathcal E_cL))$ (0.101, 0.66, and 1.33 mA), explicitly presented as an approximation, or one slip.
- 0. Correct square-law curves, with velocity-saturation values missing or off by more than 20%.
- -2. Claims as fact that velocity saturation increases current or has a small effect, or uses the fully velocity-limited asymptote $k'W\mathcal E_cV_{ov}$ (0.58, 2.0, and 3.5 mA) as the result.
