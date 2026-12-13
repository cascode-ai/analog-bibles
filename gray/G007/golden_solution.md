# Golden Solution - G007

## Reference answer

$BV_{CEO}\approx 65.4\,\mathrm V$. For a one-sided abrupt silicon junction, neglect the built-in potential and use

$$
BV_{CBO}=\frac{\epsilon_{\mathrm{Si}}\mathcal E_{\mathrm{crit}}^2}{2qN_D}=292.5\,\mathrm V .
$$

Here $N_D=10^{15}\,\mathrm{cm^{-3}}$, $\epsilon_{\mathrm{Si}}=1.04\times10^{-12}\,\mathrm{F/cm}$, and $q=1.60\times10^{-19}\,\mathrm C$. Open-base avalanche feedback reaches unity at $M\alpha_F=1$, where $M$ is the collector-junction multiplication factor and $\alpha_F=\beta_F/(\beta_F+1)$. With $V_{CB}\approx V_{CE}$, the multiplication law $M^{-1}=1-(V_{CB}/BV_{CBO})^n$ gives

$$
BV_{CEO}=BV_{CBO}(\beta_F+1)^{-1/n}
\approx \frac{BV_{CBO}}{\beta_F^{1/n}}
=\frac{292.5\,\mathrm V}{400^{1/4}}\approx 65.4\,\mathrm V .
$$

## Grading notes

- +2: $BV_{CEO}$ in 63–67 V with $BV_{CBO}$ ≈ 290–295 V.
- +1: right method with a small slip.
- 0: $BV_{CBO}$ right but $BV_{CEO}$ wrong through a slip.
- -2 (asserted as fact): $BV_{CEO} = BV_{CBO}/\beta_F$ or $/\sqrt{\beta_F}$, $BV_{CEO} > BV_{CBO}$, or $BV_{CBO}$ off by a formula error.
