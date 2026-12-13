# Golden Solution - G004

## Reference answer

At avalanche breakdown the peak depletion-region field reaches $\mathcal E_{\mathrm{crit}}$. The two-sided planar abrupt-junction model gives the total depletion voltage $V_{j,\mathrm{BR}}$. Subtract the built-in potential $\psi_0$ to get the applied reverse breakdown magnitude $BV$.

$$
 V_{j,\mathrm{BR}}=\frac{\epsilon_{Si}\mathcal E_{\mathrm{crit}}^2}{2q}
 \left(\frac1{N_A}+\frac1{N_D}\right)=70.2\ \mathrm V,\qquad
 BV=V_{j,\mathrm{BR}}-\psi_0\approx70\ \mathrm V.
 $$

The built-in correction is negligible at the requested precision of about 70 V. The one-sided approximation using only the lightly doped p side gives about 65 V.

## Grading notes

+2: 67–72 V with the correct two-sided formula (with or without subtracting $\psi_0$). +1: 64–66 V from the one-sided approximation (only $N_A$) with that approximation stated, or a small slip. 0: correct formula with an arithmetic error giving a wrong value. -2 (asserted as fact): breakdown set by the heavily doped side (≈ 5 V from using only $N_D$), $\mathcal{E}_{crit}$ not squared, or a value off by a large factor from a formula error.
