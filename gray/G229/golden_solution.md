# Golden Solution - G229

## Reference answer

$t_r \approx 2.20\,T_0 \approx 14.5\ \mathrm{ns}$ (equivalently $0.35/f_{-3\mathrm{dB}}$ with $f_{-3\mathrm{dB}} = 1/(2\pi T_0) \approx 24.2\ \mathrm{MHz}$; the exact two-pole step response gives $14.4\ \mathrm{ns}$).

- **Gain and dominant time constant:** $g_m = 1.94\ \mathrm{mA/V}$, $r_o = \infty$ ($\lambda = 0$), so $A_0 = -g_m R_L = -38.7$. Zero-value time constants: $C_{gs}R_S = 0.747\ \mathrm{ns}$ ($\approx 0.75\ \mathrm{ns}$) and $C_{gd}(R_S + R_L + g_m R_L R_S) = 5.84\ \mathrm{ns}$, giving $T_0 = 6.59\ \mathrm{ns}$. Because the two poles are separated by a factor of $\approx 206$, a single dominant pole with $\tau = T_0$ accurately describes the step response.
- **Output waveform (1-mV step):** $v_o(t) \approx -38.7\ \mathrm{mV}\,(1 - e^{-t/6.59\ \mathrm{ns}})$ — an inverted first-order exponential reaching $-20.6\ \mathrm{mV}$ ($\approx -21\ \mathrm{mV}$) at $5\ \mathrm{ns}$, $-30.2\ \mathrm{mV}$ ($\approx -30\ \mathrm{mV}$) at $10\ \mathrm{ns}$, $-34.9\ \mathrm{mV}$ ($90\%$) at $15.2\ \mathrm{ns}$, and $-36.9\ \mathrm{mV}$ ($\approx -37\ \mathrm{mV}$) at $20\ \mathrm{ns}$; it settles within $1\%$ of $-38.7\ \mathrm{mV}$ after $30.3\ \mathrm{ns}$ ($\approx 30\ \mathrm{ns}$) and remains flat at $-38.7\ \mathrm{mV}$ out to $300\ \mathrm{ns}$. (The right-half-plane zero at $g_m/C_{gd} = 1.38\times 10^{11}\ \mathrm{rad/s}$ produces only a negligible $+4.2\ \mu\mathrm{V}$ initial positive blip peaking at $t \approx 6.5\ \mathrm{ps}$.)

![Output voltage falling exponentially from 0 to −38.7 mV over 0–300 ns for a 1-mV step input, with a 0–35 ns inset showing the 10% (0.69 ns) and 90% (15.2 ns) points, tr ≈ 14.5 ns, and 1% settling at 30.3 ns](/q/G229/solution-waveform.svg)

## Grading notes

+2: $t_r \approx 13\text{–}16\ \mathrm{ns}$ and a sketch of an inverted exponential settling to $\approx -38.7\ \mathrm{mV}$ within a few tens of ns and flat thereafter to $300\ \mathrm{ns}$. +1: correct rise time with the final value or polarity left unspecified, or a correct waveform with a slightly off $t_r$ ($\pm 25\%$). 0: $t_r$ right but the waveform wrong (e.g., still rising at $300\ \mathrm{ns}$), or the waveform right (correct polarity, final value, and settling timescale) with $t_r$ omitted or off by more than $\pm 25\%$ without a conceptual definition error. −2 (asserted as fact): non-inverting final value, final value off by a large factor, or $t_r$ computed as $1/f_{-3\mathrm{dB}}$ ($\approx 41\ \mathrm{ns}$, omitting the $0.35$ factor) or $T_0$ ($\approx 6.6\ \mathrm{ns}$, omitting the $2.2$ factor) and stated as the 10–90% rise time.
