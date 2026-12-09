# Golden Solution - R159

## Reference answer

Because drain voltages and load resistance are unspecified, we follow Section 4.2.2 using an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$. At equilibrium each matched NMOS carries half the tail current $I_{SS}$. With $\beta=\mu_nC_{ox}(W/L)$, the saturation square law gives

$$
I_{D1}=I_{D2}=\frac{I_{SS}}2=\frac{\beta}{2}V_{ov}^{\,2},
\qquad
V_{ov}=V_{GS}-V_{TH}=\sqrt{\frac{I_{SS}}{\beta}}.
$$

| $W/L$ | $\beta$ (mA/V²) | $V_{ov}$ per device (V) |
|---|---:|---:|
| $25/0.5$ | 6.7 | 0.386 |
| $50/0.5$ | 13.4 | 0.273 |

At the same tail current, halving $W/L$ increases $V_{ov}$ by a factor of $\sqrt2$.

## Grading notes

- +2. Obtain 0.386 V (±3%) and identify it as $\sqrt2$ times the 0.273 V comparison value.
- +1. Obtain the correct value for $25/0.5$ with the comparison missing or numerically off.
- 0. Use the correct formula with incorrect arithmetic.
- -2. Assert as fact that reducing $W/L$ reduces the overdrive, or that the scaling factor is 2.
