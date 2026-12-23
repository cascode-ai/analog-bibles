# Golden Solution - G187

## Reference answer

General result with $R = (R_S + r_b)\|r_\pi$: $Z_o(s) = \dfrac{1 + sR(C_\pi + C_\mu)}{sC_\mu(1 + g_mR + sRC_\pi)}$; equivalent circuit (Foster II): $C_\infty = C_\mu C_\pi/(C_\pi + C_\mu) = 0.285$ pF in parallel with a series $R_x$–$C_x$ branch, $C_x = C_\mu[1 + g_mR - C_\pi/(C_\pi + C_\mu)]$, $R_x = R(C_\pi + C_\mu)/C_x$. (Equivalently, Foster I puts $C_{\mathrm{lf}} = C_\mu(1 + g_mR)$ in series with $R_p \| C_p$.) Device: $g_m = 19.2$ mA/V, $r_\pi = 10.4\ \mathrm{k\Omega}$, $C_\pi = 5.82$ pF.

(1) $R_S = 0$: $R = r_b\|r_\pi = 292\ \Omega$, $g_mR = 5.61$. Low-frequency capacitance $C_{\mathrm{lf}} = C_\mu(1 + g_mR) = 1.98$ pF; zero at $5.60\times10^8$ rad/s (89.2 MHz); pole at $3.89\times10^9$ rad/s (620 MHz). Equivalent circuit: $C_\infty = 0.285$ pF, $C_x = 1.70$ pF, $R_x = 1.05\ \mathrm{k\Omega}$ (or Foster I: $C_{\mathrm{lf}} = 1.98$ pF in series with $R_p = 771\ \Omega \| C_p = 0.333$ pF). Bode mid-frequency asymptote between the zero and pole: $R_{\mathrm{mid}} = 1/(\omega_z C_{\mathrm{lf}}) = R_x C_x/(C_x + C_\infty) = 900\ \Omega$. Plot: $|Z_o| \approx 80.3$ MΩ at 1 kHz falling at −20 dB/decade (80.3 kΩ at 1 MHz, 8.08 kΩ at 10 MHz); it only begins to bend near 89 MHz and is 1.19 kΩ at 100 MHz (not yet reaching its 900 Ω mid-frequency asymptote within 100 MHz).

(2) $R_S = \infty$: $R = r_\pi = 10.4\ \mathrm{k\Omega}$, $g_mR = \beta = 200$. Low-frequency capacitance $C_{\mathrm{lf}} = C_\mu(1 + \beta) = 60.3$ pF; zero at $1/[r_\pi(C_\pi + C_\mu)] = 1.57\times10^7$ rad/s (2.50 MHz); pole at $(1+\beta)/(r_\pi C_\pi) = 3.32\times10^9$ rad/s (528 MHz). Equivalent circuit: $C_\infty = 0.285$ pF, $C_x = 60.0$ pF, $R_x = 1.06\ \mathrm{k\Omega}$ (or Foster I: $C_{\mathrm{lf}} = 60.3$ pF in series with $R_p = 1.05\ \mathrm{k\Omega} \| C_p = 0.287$ pF). Bode mid-frequency plateau: $R_{\mathrm{mid}} = 1/(\omega_z C_{\mathrm{lf}}) = 1.06\ \mathrm{k\Omega}$ ($1.056\ \mathrm{k\Omega}$). Plot: $|Z_o| \approx 2.64$ MΩ at 1 kHz falling at −20 dB/decade (26.4 kΩ at 100 kHz, 2.84 kΩ at 1 MHz), flattening near 2.5 MHz onto the ≈ 1.06 kΩ plateau (1.09 kΩ at 10 MHz, 1.04 kΩ at 100 MHz).

In both cases the Foster-II branch resistance $R_x$ is nearly independent of $R_S$ and close to $(C_\pi + C_\mu)/(g_mC_\mu) = 1.06\ \mathrm{k\Omega}$ ($1.05\ \mathrm{k\Omega}$ and $1.06\ \mathrm{k\Omega}$). However, the Bode mid-frequency asymptote $R_{\mathrm{mid}} = R_x C_x/(C_x + C_\infty) = \dfrac{g_mR}{1+g_mR}\dfrac{C_\pi+C_\mu}{g_mC_\mu}$ is 15% lower for $R_S = 0$ ($900\ \Omega$, since $g_mR = 5.61$ is moderate and $C_\infty$ is 14.4% of $C_{\mathrm{lf}}$) than for $R_S = \infty$ ($1.06\ \mathrm{k\Omega}$, where $g_mR = 200 \gg 1$). $R_S$ sets the low-frequency (Miller) capacitance $C_\mu(1 + g_mR)$ and hence the zero (break) frequency. (With $r_o = \infty$ there is no resistive limit at low frequency.)

## Grading notes

Credit is split equally between the two cases. For each case, +2-level content requires the correct $Z_o(s)$ structure, a valid equivalent circuit (Foster II with $C_\infty = 0.285$ pF in parallel with series $R_x$–$C_x$, or Foster I with $C_{\mathrm{lf}}$ in series with $R_p \| C_p$, or an equivalent passive realization), and an accurate log–log magnitude plot across 1 kHz–100 MHz with key values within ±10%:
- Case (1) ($R_S = 0$): low-frequency capacitance $C_{\mathrm{lf}} \approx 1.98$ pF ($\approx 80$ MΩ at 1 kHz), break (zero) frequency $f_z \approx 89$ MHz, and $|Z_o(100\ \mathrm{MHz})| \approx 1.19$ kΩ; accept $R_x \approx 1.05$ kΩ (Foster II), $R_{\mathrm{mid}} \approx 900\ \Omega$ (Bode mid-frequency asymptote), or $R_p \approx 771\ \Omega$ (Foster I) according to the chosen form.
- Case (2) ($R_S = \infty$): low-frequency capacitance $C_{\mathrm{lf}} \approx 60.3$ pF ($\approx 2.64$ MΩ at 1 kHz), break (zero) frequency $f_z \approx 2.5$ MHz, and mid-frequency plateau $\approx 1.06$ kΩ ($1.04$–$1.09$ kΩ from 10 to 100 MHz).

Score bands:
- **+2**: both cases right (within ±10% on key frequencies, capacitances, resistances, and plotted magnitudes).
- **+1**: one case right and the other with a minor slip (or a minor false claim in a side remark).
- **0**: one case right and the other wrong or missing.
- **−1**: both cases have major errors or missing key elements (e.g., wrong equivalent circuit or break frequencies in both cases), though the basic capacitive small-signal model is recognized.
- **−2** (asserted as fact): output impedance taken as resistive $r_o$ or infinite, Miller multiplication omitted, or the $R_S = 0$ and $R_S = \infty$ low-frequency capacitances interchanged.

A drawing slip in an auxiliary test-circuit sketch (e.g., the $g_m$ generator drawn to the wrong node) is trivial and does not lower +2 when the answer's own written node equations use the correct connections and the requested one-port equivalent and values are right.
