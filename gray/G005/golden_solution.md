# Golden Solution - G005

## Reference answer

Let $N$ be the light-side doping, $BV$ the applied reverse breakdown magnitude, and $\psi_0$ the built-in potential. The planar peak field at breakdown must equal $\mathcal E_{\mathrm{crit}}/1.5$. With $BV=150\ \mathrm V$ and $BV\gg\psi_0$,

$$
 \mathcal E_{\mathrm{crit}}=1.5\sqrt{\frac{2qN(\psi_0+BV)}{\epsilon_{Si}}},\qquad
 N\approx \frac{\epsilon_{Si}(\mathcal E_{\mathrm{crit}}/1.5)^2}{2q\,BV}
 =8.67\times10^{14}\ \mathrm{cm^{-3}}.
 $$

This doping gives breakdown at about 150 V. It is the upper limit in this model for a breakdown voltage of at least 150 V.

## Grading notes

+2: $N$ in (8.4–9.0)×10¹⁴ cm⁻³ for the lightly doped side, from the field condition with the 1.5 factor applied to the field. +1: correct method and conclusion with a small arithmetic slip. 0: correct method but the factor 1.5 left out (giving 1.95×10¹⁵) with the rest sound, or the result not identified as the lightly doped side. -2 (asserted as fact): the factor 1.5 applied to the voltage (giving ≈ 1.3×10¹⁵) or in the wrong direction (≈ 4.4×10¹⁵), or a formula error in the breakdown relation.
