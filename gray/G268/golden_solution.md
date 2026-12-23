# Golden Solution - G268

## Reference answer

$i_o/v_s \approx 4.37\ \mathrm{mA/V}$ ($= 1/229\ \Omega$), loop transmission $T \approx 6.98$, $R_{in} \approx 34.3\ \mathrm{k\Omega}$, $R_{out} \approx 0.64\ \mathrm{M\Omega}$ ($638\ \mathrm{k\Omega}$).

- Small-signal parameters: $g_m = I_C/V_T = 38.46\ \mathrm{mS}$, $r_\pi = \beta/g_m = 3.90\ \mathrm{k\Omega}$, $r_o = V_A/I_C = 80\ \mathrm{k\Omega}$.
- Series–series feedback view (collector at ac ground, $r_o$ neglected in $a$): the feedback voltage $v_f = R_E i_o$ subtracts from $v_s$ in the input loop, so the error voltage $v_i = v_s - v_f$ drops across $r_b + r_\pi + R_E$ (producing $v_\pi = v_i\,r_\pi/(r_b+r_\pi+R_E)$ across $r_\pi$); $a = \dfrac{g_m}{1 + (r_b+R_E)/r_\pi} = \dfrac{38.46\ \mathrm{mS}}{1.1026} = 34.88\ \mathrm{mA/V}$, $f = R_E = 200\ \Omega$, $T = af = 6.98$ (unrounded $6.977$).
- Closed-loop transconductance: $A = \dfrac{a}{1+T} = \dfrac{34.88\ \mathrm{mA/V}}{7.977} = 4.37\ \mathrm{mA/V}$; equivalently $1/A = R_E + 1/g_m + (r_b+R_E)/\beta = 200 + 26 + 2.67 = 228.7\ \Omega$.
- Input impedance: $R_{in} = (1+T)(r_b + r_\pi + R_E) = 7.977 \times 4.30\ \mathrm{k\Omega} = 34.3\ \mathrm{k\Omega} = r_b + r_\pi + (\beta+1)R_E$.
- Output impedance: $R_{out} \approx r_o\left(1 + \dfrac{g_mR_E}{1 + (r_b+R_E)/r_\pi}\right) = 80\ \mathrm{k\Omega} \times 7.977 = 638\ \mathrm{k\Omega} \approx 0.64\ \mathrm{M\Omega}$ (exact nodal/Blackman value including $+ R_E\|(r_b+r_\pi) = 191\ \Omega$ is $638.3\ \mathrm{k\Omega}$).
- Retaining finite $r_o = 80\ \mathrm{k\Omega}$ in the gain, input impedance, and return-ratio equations changes them by less than $0.25\%$ ($i_o/v_s = 4.37\ \mathrm{mA/V}$, return ratio $\mathcal{R} = 6.96$, $R_{in} = 34.2\ \mathrm{k\Omega}$, $R_{out} = 638.3\ \mathrm{k\Omega}$).

## Grading notes

Four quantities ($i_o/v_s$, $T$, $R_{in}$, $R_{out}$). +2: all four quantities correct with $r_b$ included (whether $r_o$ is neglected or retained in $i_o/v_s$, $T$, and $R_{in}$): $i_o/v_s$ in 4.30–4.45 mA/V, $T$ in 6.8–7.2 (also accepting $T \approx g_m R_E \approx 7.7$ if $(r_b+R_E)/r_\pi$ is explicitly stated as neglected and the other three quantities stay in range), $R_{in}$ in 33.5–35.0 kΩ, and $R_{out}$ in 0.60–0.67 MΩ. +1: one quantity off by a minor calculation/approximation slip (e.g. using $T = g_m R_E \approx 7.7$ without noting the approximation or carrying it into $R_{out} \approx 0.70$ MΩ), or omitting the given $r_b = 200$ Ω throughout (which yields $i_o/v_s \approx 4.40$ mA/V, $T \approx 7.32$, $R_{in} \approx 34.1$ kΩ, and $R_{out} \approx 0.67$ MΩ) with otherwise valid feedback or direct analysis. 0: two of the four quantities right. −1: only one of the four quantities right, or multiple modeling/calculation slips without asserting a fundamental no-feedback misconception as fact. −2 (asserted as fact): $R_{in} = r_\pi + R_E$ (or $r_b + r_\pi + R_E$) without the $(\beta+1)$ / $(1+T)$ factor, $R_{out} = r_o$ (feedback ignored), or $i_o/v_s = g_m$.
