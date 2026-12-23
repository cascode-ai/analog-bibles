# Golden Solution - A056

## Reference answer

$C_{BD} = C_{BS} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}$.

- Drain and source are each a $9\ \mu\mathrm{m} \times 22\ \mu\mathrm{m}$ n⁺ diffusion (the $20\ \mu\mathrm{m} \times 22\ \mu\mathrm{m}$ active area minus the $2\ \mu\mathrm{m}$ poly gate, split symmetrically): area $A = 198\ \mu\mathrm{m}^2$, perimeter (all four sides) $P = 2(9 + 22) = 62\ \mu\mathrm{m}$.
- Cut off with drain, source, and p-substrate at ground ($V_{BD} = V_{BS} = 0$): $C_{BD} = C_{BS} = \mathrm{CJ}\cdot A + \mathrm{CJSW}\cdot P = (770\times10^{-6}\ \mathrm{F/m^2})(198\times10^{-12}\ \mathrm{m^2}) + (380\times10^{-12}\ \mathrm{F/m})(62\times10^{-6}\ \mathrm{m}) = 152.46\ \mathrm{fF} + 23.56\ \mathrm{fF} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}$.
- The bottom (area) term ($152.46\ \mathrm{fF}$, $86.6\%$) dominates for a diffusion this large.

## Grading notes

+2: $176\ \mathrm{fF}$ ($\pm 3\%$, i.e., $171$–$181\ \mathrm{fF}$) for each of $C_{BD}$ and $C_{BS}$, from $9 \times 22\ \mu\mathrm{m}$ diffusions at zero bias with all four sides counted. +1: the gate-side edge left out of the perimeter ($P = 40\ \mu\mathrm{m}$, $C \approx 168\ \mathrm{fF}$) despite the instruction, or a small arithmetic/rounding slip with the right dimensions and method. 0: the sidewall term omitted ($152.5\ \mathrm{fF}$, or $152\ \mathrm{fF}$) with the right area, or a diffusion linear dimension misread by one or two grid squares (e.g., $9 \times 21\ \mu\mathrm{m} \to 168\ \mathrm{fF}$ or $8 \times 22\ \mu\mathrm{m} \to 158\ \mathrm{fF}$) with the right zero-bias method. −2 (asserted as fact): the whole active region ($20 \times 22\ \mu\mathrm{m}$) taken as each diffusion, a nonzero reverse bias invented and applied, or the gate-oxide capacitance added to the junction capacitance.
