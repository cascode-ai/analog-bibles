# Golden Solution - R158

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$, $\beta=\mu_nC_{ox}(W/L)$, $V_{ov}=\sqrt{I_{SS}/\beta}\approx0.273\ \mathrm{V}$ and $u=(\Delta V/V_{ov})^2$. In the saturation square-law model, the ratio to the equilibrium transconductance is

$$
r=\frac{G_m}{G_m(0)}=\frac{2-u}{\sqrt{4-u}},
\qquad
(2-u)^2=r^2(4-u),\quad 0\le u<2 .
$$

| Drop | Remaining ratio $r$ | Physical root $u$ | Differential input $\Delta V=\pm V_{ov}\sqrt{u}$ |
| --- | ---: | ---: | ---: |
| 10% | 0.90 | 0.2593 | $\pm0.139\ \mathrm{V}$ |
| 90% | 0.10 | 1.8535 | $\pm0.372\ \mathrm{V}$ |

Both magnitudes are below the full-steering threshold $\sqrt{2}V_{ov}\approx0.386\ \mathrm{V}$.

## Grading notes

The two values carry equal weight. Either sign is accepted.

- +2 for approximately 0.139 V and 0.372 V, both within $\pm3\%$.
- +1 for one correct value and a numerical slip in the other, or for both values within $\pm8\%$.
- 0 for one correct value and a substantive error in the other, or for a correct equation left unsolved.
- −2 for asserting values beyond the 0.386 V cutoff, giving values from a linearized or incorrect expression for $G_m$ (such as 0.027 V for the 10% drop), or asserting that $G_m$ increases as the imbalance grows.
