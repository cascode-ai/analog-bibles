# Golden Solution - R718

## Reference answer

$M \approx 1.85\ \mathrm{nH}$.

- Image theory: for $h = 5\ \mathrm{mm}$, $d = 1\ \mathrm{mm}$, and $\ell = 4\ \mathrm{mm}$, the perfectly conducting ground plane replaces each wire's return path by an image wire carrying the opposite current at depth $h$ below the plane. The mutual inductance per unit length is $M' = \frac{\mu_0}{2\pi}\ln\frac{\sqrt{d^2 + (2h)^2}}{d} = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right]$, with $\mu_0/(4\pi) = 0.1\ \mathrm{nH/mm}$.
- $M' = 0.1\ln(1 + 10^2)\ \mathrm{nH/mm} = 0.1\ln(101)\ \mathrm{nH/mm} \approx 0.4615\ \mathrm{nH/mm}$.
- $M = M'\ell = (0.1\ \mathrm{nH/mm})\ln(101) \times 4\ \mathrm{mm} \approx 1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}$ (or $1.84\ \mathrm{nH}$ with the $2h \gg d$ approximation $M' \approx 0.2\ln(2h/d)\ \mathrm{nH/mm}$).

## Grading notes

+2: $1.85\ \mathrm{nH}$ ($\pm 5\%$), from the two-wire-above-ground formula $M' = 0.1\ln[1 + (2h/d)^2]\ \mathrm{nH/mm}$ ($1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}$) or its $2h \gg d$ approximation $M' \approx 0.2\ln(2h/d)\ \mathrm{nH/mm}$ ($1.842\ \mathrm{nH} \approx 1.84\ \mathrm{nH}$).

+1: correct formula with a small arithmetic slip.

0: a finite-length (Neumann-type) calculation with image return ($\approx 0.89\ \mathrm{nH} \approx 0.9\ \mathrm{nH}$) despite the instruction to neglect end effects, or the correct per-unit-length value ($0.46\ \mathrm{nH/mm}$) without multiplying by the $4\ \mathrm{mm}$ length.

-2 (asserted as fact): ground plane ignored with a free-space formula presented as the answer; $h$ and $d$ interchanged (giving $M' = 0.1\ln[1 + (2d/h)^2] \approx 0.0148\ \mathrm{nH/mm}$, $M \approx 0.059\ \mathrm{nH}$) or the ratio $2h/d$ inverted (giving $M' = 0.1\ln[1 + (d/(2h))^2] \approx 0.0010\ \mathrm{nH/mm}$, $M \approx 0.0040\ \mathrm{nH}$); or a self-inductance formula used for the mutual inductance.
