# Golden Solution - G198

## Reference answer

$v_o/v_i \approx -13.2$; $T_0 \approx 41.3$ ns ($\approx 41$ ns), $f_{-3\text{dB}} \approx 3.85$ MHz ($\approx 3.9$ MHz).

- $g_m = I_C/V_T = 38.5$ mA/V, $r_\pi = \beta/g_m = 5.2\ \mathrm{k\Omega}$, $C_\pi = g_m/\omega_T - C_\mu = 10.2 - 0.2 = 10.0$ pF ($C_{je}$ is already included in $C_\pi$ at $I_C = 1$ mA).
- $R_i = r_\pi + (\beta + 1)R_E = 65.5\ \mathrm{k\Omega}$; $G_m = \beta/R_i = 3.05$ mA/V ($\approx g_m/(1 + g_m R_E) = 3.07$ mA/V).
- Low-frequency gain: $v_o/v_i = -\beta R_L/(R_S + R_i) = -200 \times 5\ \mathrm{k\Omega}/75.5\ \mathrm{k\Omega} = -13.2$.
- $R_{\pi0} = r_\pi \parallel \dfrac{R_S + R_E}{1 + g_m R_E} = 5.2\ \mathrm{k\Omega} \parallel 821\ \Omega = 709\ \Omega$ → $C_\pi R_{\pi0} = 7.1$ ns.
- $R_{\mu0} = R_1 + R_L + G_m R_L R_1$ with $R_1 = R_S \parallel R_i = 8.68\ \mathrm{k\Omega}$ and $G_m R_L R_1 = \beta R_L R_S/(R_S + R_i) = 132.5\ \mathrm{k\Omega}$ → $R_{\mu0} = (8.68 + 5 + 132.5)\ \mathrm{k\Omega} = 146\ \mathrm{k\Omega}$ → $C_\mu R_{\mu0} = 29.2$ ns.
- $R_{cs0} = R_L = 5\ \mathrm{k\Omega}$ → $C_{cs} R_{cs0} = 5.0$ ns.
- $T_0 = 41.3$ ns → $f_{-3\text{dB}} \approx 1/(2\pi T_0) = 3.85$ MHz (exact nodal analysis: 3.97 MHz). Compared with the undegenerated stage ($-65.8$, $0.92$ MHz), degeneration cuts the gain by $\approx 5$ and raises the bandwidth by $\approx 4$.

## Grading notes

- +2: Low-frequency gain $\approx -13.2$ ($\pm 5\%$) and $f_{-3\text{dB}} \approx 3.6\text{–}4.1$ MHz from correct zero-value resistances ($R_{\pi0} \approx 0.71\ \mathrm{k\Omega}$, $R_{\mu0} \approx 146\ \mathrm{k\Omega}$, $R_{cs0} = 5\ \mathrm{k\Omega}$). Using the standard $\alpha \approx 1$ approximation $G_m \approx g_m/(1 + g_m R_E)$ (giving $R_{\mu0} \approx 147\ \mathrm{k\Omega}$, $T_0 \approx 41.4$ ns, $f_{-3\text{dB}} \approx 3.84$ MHz) is fully acceptable for +2.
- +1: One minor slip with an otherwise sound zero-value time-constant analysis, such as omitting $C_{cs}$ ($T_0 \approx 36.3$ ns, $f_{-3\text{dB}} \approx 4.38$ MHz), double-counting $C_{je}$ on top of $C_\pi$ derived from $f_T$ ($C_\pi = 12.0$ pF, $f_{-3\text{dB}} \approx 3.72$ MHz), omitting $r_\pi$ in parallel for $R_{\pi0}$ ($R_{\pi0} \approx 821\ \Omega$, $f_{-3\text{dB}} \approx 3.75$ MHz), or giving the rough gain $-R_L/R_E \approx -16.7$ (ignoring $R_S$ and $r_\pi$) only when explicitly labeled as an approximation alongside a correct bandwidth.
- 0: Correct gain with a wrong bandwidth caused by an incorrect zero-value resistance, or correct bandwidth with an incorrect gain (including presenting $-R_L/R_E \approx -16.7$ as the exact gain without qualification).
- −2 (asserted as fact): Claiming emitter degeneration reduces the bandwidth, presenting the undegenerated time constants ($T_0 \approx 172$ ns, $f_{-3\text{dB}} \approx 0.92$ MHz) as the answer, omitting the Miller term in $R_{\mu0}$, or giving a non-inverting (positive) gain.
