# Golden Solution - A012

## Reference answer

$$
R_{in}=\frac{R}{1-A_v}
=\frac{50\ \mathrm{k\Omega}}{1-0.99}
=5\ \mathrm{M\Omega}.
$$

The ideal output gives $K=v_o/v_i=A_v$. The bridge draws $(v_i-v_o)/R=(1-K)v_i/R$ at the input, so its input-side Miller resistance is $R/(1-K)$. The ideal amplifier input draws zero current, making this the entire input resistance.

## Grading notes

+2: 5 MΩ via $R/(1 - A_v)$ (a direct current calculation giving 5 MΩ is equally fine). +1: correct expression with a unit or rounding slip that is obviously a typo. 0: correct expression with an arithmetic error in the value. −2 (asserted as fact): ≈ 25 kΩ from $R/(1 + A_v)$ (inverting-gain formula), 500 Ω from $R(1 - A_v)$, 50 kΩ (Miller effect ignored), −4.95 MΩ (the output-side element) or an infinite input resistance.
