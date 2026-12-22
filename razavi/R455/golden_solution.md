# Golden Solution - R455

## Reference answer

$A_2 = g_{m5}(r_{O5}\|r_{O6}) \approx 26.7$ (inverting).

- $g_{m5} = 2I_D/V_{OD5} = 2(1\ \mathrm{mA})/0.25\ \mathrm{V} = 8$ mS.
- $r_{O5} = 1/(0.1 \times 1\ \mathrm{mA}) = 10$ kΩ, $r_{O6} = 1/(0.2 \times 1\ \mathrm{mA}) = 5$ kΩ → 3.33 kΩ.
- $A_2 = 8\ \mathrm{mS} \times 3.33\ \mathrm{k\Omega} = 26.7$ (equivalently $2/[V_{OD}(\lambda_n + \lambda_p)]$).

## Grading notes

+2: ≈ −26.7 (or magnitude 26.7; ±3%), as $-g_{m5}(r_{O5}\|r_{O6})$ (with $r_{O5} = 10\ \mathrm{k\Omega}$ and $r_{O6} = 5\ \mathrm{k\Omega}$ correctly assigned when computed individually) or equivalently $2/[V_{OD5}(\lambda_n + \lambda_p)]$. +1: right expression with a small slip (e.g., an arithmetic/rounding slip keeping the gain within ±10%, or swapping $\lambda_n$ and $\lambda_p$ when evaluating individual $r_{O5}$ and $r_{O6}$ values, which leaves $r_{O5}\|r_{O6}$ and the gain 26.7 unchanged). 0: right method but $g_{m5}$ or $r_O$ off by a slip changing the result by >10%. −2 (asserted as fact): $r_{O5}$ or $r_{O6}$ alone used (gain 80 or 40), or $g_{m6}$ added to $g_{m5}$ ($M_6$ is a current source with fixed gate, giving 53.3).
