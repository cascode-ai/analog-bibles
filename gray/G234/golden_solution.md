# Golden Solution - G234

## Reference answer

$t_r \approx 2.2\,T_0 \approx 229\ \mathrm{ns}$ (zero-value time constant $T_0 = 104.1\ \mathrm{ns}$, $f_{-3\mathrm{dB}} \approx 1.53\ \mathrm{MHz}$; exact two-pole response gives $t_r \approx 227\ \mathrm{ns}$).

- **Small-signal parameters and gain:** At $I_C = 1\ \mathrm{mA}$, $g_m = I_C/V_T = 38.46\ \mathrm{mA/V}$, $r_\pi = \beta/g_m = 2.6\ \mathrm{k\Omega}$, and $C_\pi = g_m/(2\pi f_T) - C_\mu = 11.84\ \mathrm{pF}$. With $R_S = 5\ \mathrm{k\Omega}$ and $R_L = 3\ \mathrm{k\Omega}$, $A_0 = -g_m R_L \frac{r_\pi}{R_S + r_\pi} = -39.5$.
- **Dominant time constant:** With $R_{\pi0} = R_S \parallel r_\pi = 1.71\ \mathrm{k\Omega}$ and $R_{\mu0} = R_{\pi0} + R_L + g_m R_L R_{\pi0} = 202\ \mathrm{k\Omega}$, $T_0 = R_{\pi0} C_\pi + R_{\mu0} C_\mu + R_L C_{cs} = 20.3 + 80.8 + 3.0 = 104.1\ \mathrm{ns}$.
- **Output waveform (1-mV step):** $v_o(t) \approx -39.5\ \mathrm{mV}\,(1 - e^{-t/104.1\ \mathrm{ns}})$ gives $-15.1\ \mathrm{mV}$ at $50\ \mathrm{ns}$, $-24.4\ \mathrm{mV}$ at $100\ \mathrm{ns}$, $-33.7\ \mathrm{mV}$ at $200\ \mathrm{ns}$, and $-37.3\ \mathrm{mV}$ ($94\%$) at $300\ \mathrm{ns}$. Over the 0–300 ns window the output is still visibly approaching its $-39.5\ \mathrm{mV}$ final value (crossing $90\%$ at $\approx 240\ \mathrm{ns}$).

![Output voltage over 0 to 300 ns, an exponential falling toward −39.5 mV and not yet settled at 300 ns](/q/G234/solution-waveform.svg)

## Grading notes

Two parts: rise time and output waveform. +2: $t_r$ ≈ 210–250 ns (zero-value time constant ≈ 229 ns or exact two-pole ≈ 227 ns) and an inverted exponential with $\tau$ ≈ 100–105 ns, final value −39.5 mV (within ±5%), still visibly approaching steady state at 300 ns (≈ −37 mV). +1: both parts mostly right with a minor slip — e.g., correct $t_r$ and inverted exponential timescale but the 300-ns value or final value omitted/slightly off, or correct waveform with $t_r$ slightly outside 210–250 ns (within ±25%) due to a non-conceptual arithmetic/rounding slip. 0: only one of the two parts correct — $t_r$ right but the waveform wrong (e.g., settled in 30 ns, non-inverting polarity, or wrong final value from omitting the $r_\pi/(R_S+r_\pi)$ divider), or the waveform right ($\tau \approx 104\ \mathrm{ns}$, inverted, final value $\approx -39.5\ \mathrm{mV}$) but $t_r$ wrong (e.g., $t_r$ taken as $T_0 \approx 104\ \mathrm{ns}$ without the $2.2$ factor, or omitted). −2 (asserted as fact): conceptual/modeling errors making both $t_r$ and the waveform wrong (e.g., omitting Miller multiplication of $C_\mu$ so $T_0$ and $t_r$ are far too small, non-inverting polarity or grossly wrong final value together with a wrong $t_r$, or asserting $t_r = T_0$ without the $2.2$ factor along with a wrong/missing waveform).
