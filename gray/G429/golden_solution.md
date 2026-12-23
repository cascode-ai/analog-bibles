# Golden Solution - G429

## Reference answer

$C_L \approx 8.85$ pF.

- $\omega_r \approx \dfrac{g_{m1}}{C_{L\mathrm{eff}}}\cdot\dfrac{C_2}{C_2 + C_1 + C_{ia}}$, with feedback factor $f = \dfrac{4\ \mathrm{pF}}{10.58\ \mathrm{pF}} \approx 0.3781$.
- Required $C_{L\mathrm{eff}} = \dfrac{g_{m1}f}{\omega_r} = \dfrac{(30\ \mathrm{mA/V})(4/10.58)}{1.0 \times 10^9\ \mathrm{rad/s}} \approx 11.342$ pF.
- $C_{L\mathrm{eff}} = C_L + \dfrac{C_2(C_1 + C_{ia})}{C_2 + C_1 + C_{ia}} = C_L + 2.488\ \mathrm{pF} \implies C_L = 11.342 - 2.488 = 8.854\ \mathrm{pF} \approx 8.85$ pF.
- (The dc return ratio $\mathcal{R}_{dm0} = a_{dm0}f \approx 483.9 \gg 1$, so the single-pole high-gain approximation $\omega_r \approx g_{m1}f/C_{L\mathrm{eff}}$ matches the exact $|\mathcal{R}_{dm}(j\omega_r)| = 1$ result to within $2.1 \times 10^{-6}$.)

## Grading notes

+2: $C_L$ ≈ 8.7–9.0 pF with the correct capacitive feedback factor $f$ and feedback-network loading $C_{\mathrm{fb}}$. +1: correct method with a minor arithmetic or rounding slip (e.g., 8.5–9.2 pF outside the +2 band). 0: $C_{ia}$ ignored consistently (giving $C_L = 13$ pF) or the series feedback capacitance $C_{\mathrm{fb}}$ omitted ($C_L \approx 11.3$ pF). −2 (asserted as fact): $C_L = g_{m1}/\omega_r = 30$ pF, or a result from setting the dominant pole equal to 1 Grad/s.
