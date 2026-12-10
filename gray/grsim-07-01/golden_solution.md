# Golden Solution - grsim-07-01

## Reference answer

Assuming forward-active room-temperature hybrid-$\pi$ parameters ($V_T = 26\ \mathrm{mV}$, $V_A = \infty \Rightarrow r_o \to \infty$, $C_{cs} = 0$): $g_m = I_C/V_T = 19.23\ \mathrm{mA/V}$, $r_\pi = \beta/g_m = 10.4\ \mathrm{k\Omega}$, $C_\pi = g_m/(2\pi f_T) - C_\mu = 5.82\ \mathrm{pF}$, and $R = (R_S + r_b)\parallel r_\pi = 3.51\ \mathrm{k\Omega}$.

(a) Miller-approximation $-3\ \mathrm{dB}$ frequency: With $A_0 = -g_m R_L \cdot r_\pi/(R_S + r_b + r_\pi) \approx -38.2$ ($31.6\ \mathrm{dB}$), $C_M = C_\mu(1 + g_m R_L) = 17.61\ \mathrm{pF}$, and $C_t = C_\pi + C_M = 23.43\ \mathrm{pF}$,

$$\omega_{-3\text{dB}} \approx \frac{1}{R C_t} = 1.216 \times 10^7\ \mathrm{rad/s}, \qquad f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 1.93\ \mathrm{MHz}.$$

(b) Nondominant pole and SPICE comparison: From the exact two-pole denominator $1 + b_1 s + b_2 s^2$ with $|p_2| \gg |p_1|$,

$$|p_2| \approx \frac{b_1}{b_2} = \frac{1}{R_L C_\mu} + \frac{1}{R C_\pi} + \frac{1}{R_L C_\pi} + \frac{g_m}{C_\pi} = 4.52 \times 10^9\ \mathrm{rad/s} \quad \left(\frac{|p_2|}{2\pi} \approx 720\ \mathrm{MHz}\right).$$

Linear hybrid-$\pi$ SPICE simulation confirms low-frequency gain $31.6\ \mathrm{dB}$, $-3\ \mathrm{dB}$ frequency $1.915\ \mathrm{MHz}$, exact poles at $1.92\ \mathrm{MHz}$ and $718\ \mathrm{MHz}$, and an RHP zero at $g_m/C_\mu = 6.41 \times 10^{10}\ \mathrm{rad/s}$ ($10.2\ \mathrm{GHz}$). The Miller estimate agrees within $\approx 1\%$ and $|p_2|$ within $\approx 0.3\%$.

## Grading notes

Hand parts: +2 needs (a) 1.85–2.0 MHz with gain ≈ −38 and (b) $|p_2| \approx 4.5 \times 10^9\ \mathrm{rad/s}$ (≈ 720 MHz, ±5%). A correct simulation shows a flat 31.6 dB gain, −3 dB near 1.92 MHz (±5%), a second pole near 0.7 GHz, and excess phase shift relative to the inverting midband gain ($\angle[A_v/A_0]$) heading toward $-270^\circ$ only well above the 10.2 GHz RHP zero (so total output phase $\angle[v_o/v_i]$ runs from $+180^\circ$ toward $-90^\circ$, or $-180^\circ$ to $-450^\circ$ unwrapped); discrepancies must be explained by model differences (e.g., a nonlinear model whose $C_\pi$ or $C_\mu$ differs). −2 (asserted as fact): Miller multiplication omitted, $p_2$ equated to $\omega_T$ or to $1/(R_L C_\mu)$, or a simulated −3-dB frequency off by more than 2× accepted as agreement.
