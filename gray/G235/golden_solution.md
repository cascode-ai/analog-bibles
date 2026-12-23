# Golden Solution - G235

## Reference answer

$t_r \approx 2.2\,T_0 \approx 58\ \mathrm{ns}$ (zero-value time constant $T_0 = 26.2\ \mathrm{ns}$, $f_{-3\mathrm{dB}} \approx 6.08\ \mathrm{MHz}$; an exact three-pole calculation gives $t_r \approx 49\ \mathrm{ns}$).

- **Gain:** $A_0 = -\alpha g_m R_L \frac{r_\pi}{R_S + r_\pi} = -39.1$.
- **Output waveform (1-mV step):** Single-pole approximation $v_o(t) \approx -39.1\ \mathrm{mV}\,(1 - e^{-t/26.2\ \mathrm{ns}})$ gives $-20.9\ \mathrm{mV}$ at $20\ \mathrm{ns}$, $-33.3\ \mathrm{mV}$ at $50\ \mathrm{ns}$, $-38.2\ \mathrm{mV}$ at $100\ \mathrm{ns}$, and $-39.0\ \mathrm{mV}$ at $150\ \mathrm{ns}$ (exact three-pole response: $-19.6\ \mathrm{mV}$, $-34.2\ \mathrm{mV}$, $-38.6\ \mathrm{mV}$, and $-39.0\ \mathrm{mV}$ at the same times); it settles within $1\%$ of $-39.1\ \mathrm{mV}$ after $\approx 120\ \mathrm{ns}$ (exact $\approx 105\ \mathrm{ns}$), is effectively settled at $-39.1\ \mathrm{mV}$ by $\approx 150\ \mathrm{ns}$, and remains flat to $300\ \mathrm{ns}$.

![Output voltage over 0 to 300 ns, falling to −39.1 mV within about 150 ns, single-pole and exact responses](/q/G235/solution-waveform.svg)

## Grading notes

Two parts: rise time and waveform. +2: $t_r$ ≈ 45–65 ns and an inverted exponential settling to ≈ −39 mV by ≈ 100–150 ns. +1: $t_r$ within ±30%, or the final value missing, with everything else right. 0: $t_r$ right but the waveform wrong (e.g., the final level wrong through a unit slip in $g_mR_L$, or a non-inverting output), or the waveform right but $t_r$ wrong. −2 (asserted as fact): both $t_r$ and the waveform wrong through modeling errors (e.g., a non-inverting output or a grossly wrong final value together with a wrong $t_r$), or the CE-stage rise time (≈ 230 ns) claimed for the cascode.
