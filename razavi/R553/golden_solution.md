# Golden Solution - R553

## Reference answer

At $T = 300\ \mathrm{K}$, $\dfrac{1}{R_D}\dfrac{dR_D}{dT} = +\dfrac{3}{4T} = +2.5\times10^{-3}\ \mathrm{K^{-1}}$ ($+2500\ \mathrm{ppm/K}$, $+0.25\ \%/\mathrm{K}$), i.e. $R_D \propto T^{3/4}$ locally.
- At constant $I_{SS}$ (balanced square-law pair in saturation, neglecting channel-length modulation), $g_m = \sqrt{2\mu C_{ox}(W/L)(I_{SS}/2)} = \sqrt{\mu C_{ox}(W/L)I_{SS}} \propto \mu^{1/2} \propto T^{-3/4}$, so $(1/g_m)(dg_m/dT) = -3/(4T) = -0.25\ \%/\mathrm{K}$ at $300\ \mathrm{K}$. $R_D$ must rise at the same fractional rate.

## Grading notes

+2: positive fractional TC $\alpha_R = +3/(4T) = +2.5\times10^{-3}\ \mathrm{K^{-1}}$ ($+2500\ \mathrm{ppm/K}$ or $+0.25\ \%/\mathrm{K}$) at $T = 300\ \mathrm{K}$ ($\pm 10\%$, e.g. using 293–300 K), supported by $g_m \propto \mu^{1/2}$. +1: correct symbolic expression $+3/(4T)$, but numerical evaluation at $300\ \mathrm{K}$ is omitted or has a minor arithmetic or unit-conversion slip (e.g. a power-of-10 slip between $\mathrm{K^{-1}}$, $\%/\mathrm{K}$, and $\mathrm{ppm/K}$). 0: correct zero-TC setup on $g_mR_D$ with $g_m \propto \mu^{1/2}$, but substitutes Celsius (27) instead of Kelvin ($300\ \mathrm{K}$) or stops before completing $+3/(4T)$ and the numerical value. -2 (asserted as fact): a negative TC, $+3/(2T) = +1.5/T$ ($+5000\ \mathrm{ppm/K}$, from $g_m \propto \mu$), or a TC independent of the mobility exponent.
