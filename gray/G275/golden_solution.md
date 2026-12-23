# Golden Solution - G275

## Reference answer

$\mathcal{R} \approx 63.6$, $v_o/i_i \approx -98.2$ kΩ, $R_{in} \approx 1.78$ kΩ, $R_{out} \approx 232$ Ω (exact return-ratio results, rounded to 3 significant digits).

- $g_m = \sqrt{2k'(W/L)I_D} = 4.243$ mS (saturation).
- $\mathcal{R}$ ($i_i$ open): replace $g_mv_{gs}$ by a test current $i_t$ drawn from the drain node to ground. Because the gate is open, $R_F$ carries no current ($v_g = v_d$), so $i_t$ flows through $R_L$ alone: $v_{gs} = v_d = -i_tR_L$, returned current $i_r = g_mv_{gs} = -g_mR_Li_t$, and $\mathcal{R} = -i_r/i_t = g_mR_L = 63.64$.
- $A_\infty = -R_F = -100$ kΩ ($g_m \to \infty$ gives virtual ground $v_{gs} \to 0$); $d$ ($g_m = 0$): $i_i$ flows through $R_F$ into $R_L$, so $d = +R_L = 15$ kΩ.
- $A = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = (-100\ \mathrm{k\Omega})\frac{63.64}{64.64} + \frac{15\ \mathrm{k\Omega}}{64.64} = -98{,}453\ \Omega + 232\ \Omega = -98{,}221\ \Omega \approx -98.2\ \mathrm{k\Omega}$ (exact: $R_L(1-g_mR_F)/(1+g_mR_L)$).
- Blackman's formula ($R_{\text{port}} = R_{\text{port}}(0)\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$): at both ports $\mathcal{R}(\text{short}) = 0$ and $\mathcal{R}(\text{open}) = \mathcal{R} = 63.64$, with $R_{in}(0) = R_F + R_L = 115\ \mathrm{k\Omega}$ and $R_{out}(0) = R_L = 15\ \mathrm{k\Omega}$, giving $R_{in} = \frac{115\ \mathrm{k\Omega}}{64.64} = 1.779\ \mathrm{k\Omega}$ and $R_{out} = \frac{15\ \mathrm{k\Omega}}{64.64} = 232.1\ \Omega$.

## Grading notes

Four quantities. +2: $\mathcal R$ 62–65, gain −97.5 to −99 kΩ, $R_{in}$ 1.74–1.82 kΩ, $R_{out}$ 227–237 Ω, with $A_\infty$, $d$ and Blackman's formula. +1: one quantity off by a slip, or $d$ neglected (gain ≈ −98.45 kΩ) with an explicit note. 0: two of four right. −2 (asserted as fact): $\mathcal R$ computed with $R_F$ loading the drain to ground (giving $g_m(R_L\|R_F)$) while claiming the input is open, wrong sign of gain, or inverted Blackman ratio.
