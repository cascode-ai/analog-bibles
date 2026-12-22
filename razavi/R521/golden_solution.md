# Golden Solution - R521

## Reference answer

With $W/L$ (β) fixed:
- $g_m = \beta^{1/3}(3I_D)^{2/3} \propto I_D^{2/3}$ starts at the origin with infinite slope and is concave. It grows faster than the square law's $\sqrt{I_D}$: doubling $I_D$ raises $g_m$ by 1.59 times instead of 1.41.
- $V_{GS}-V_{TH} = (3I_D/\beta)^{1/3} \propto I_D^{1/3}$ rises steeply at first and then flattens, more strongly than the square law's $\sqrt{I_D}$: 8 times the current doubles the overdrive, instead of 4 times.

![g_m and overdrive versus I_D at constant W/L](/q/R521/solution-curves.svg)

## Grading notes

+2: $g_m \propto I_D^{2/3}$ and $V_{GS}-V_{TH} \propto I_D^{1/3}$, both from the origin and concave. +1: right shapes with a correct comparison to the square law (faster-rising $g_m$, flatter overdrive) but no exponents, or one exponent missing. 0: shapes only, or one curve wrong. -2 (asserted as fact): square-law exponents (1/2) given for this device, $g_m$ linear in $I_D$, or the overdrive decreasing with $I_D$.
