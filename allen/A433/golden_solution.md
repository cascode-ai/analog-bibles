# Golden Solution - A433

## Reference answer

$T \approx 1.05$ µs.

- Define the normalized digital input weight $D = b_0/2 + b_1/4 + b_2/8 + b_3/16 = R_0\sum_{i=0}^{3} b_i/R_{i+1} \in \{0, 1/16, \dots, 15/16\}$. With $V_{OS} = 0$, the feedback factor is $\beta = 1/(1 + D)$ and the single-pole closed-loop bandwidth is $\omega_H = \beta\,\omega_{GB}$, where $\omega_{GB} = 2\pi\,\mathrm{GB} = 2\pi\times 10^6$ rad/s.
- The worst-case transition is from 0000 ($v_{out} = 0$) to 1111 (final value $v_{out}(\infty) = -15V_{REF}/16$, step magnitude $15|V_{REF}|/16$), which maximizes both the output step and the closed-loop time constant: $\beta = 16/31$, $\omega_H = (16/31)(2\pi\times 10^6\ \mathrm{rad/s}) = 3.243\times 10^6$ rad/s ($\tau = 1/\omega_H = 0.308$ µs).
- Requiring the remaining error magnitude to fall within $0.5\ \mathrm{LSB} = |V_{REF}|/32$: $\dfrac{15}{16}|V_{REF}|e^{-\omega_H T} \le \dfrac{|V_{REF}|}{32}$ → $T = \ln(30)/\omega_H = 1.049$ µs $\approx 1.05$ µs (approximating the full-scale step magnitude by $|V_{REF}|$, or equivalently requiring the fractional step error $e^{-\omega_H T} \le 1/2^5 = 1/32$, gives $\ln(32)/\omega_H = 1.069$ µs $\approx 1.07$ µs).

## Grading notes

+2: 1.0–1.1 µs obtained with $\beta = 16/31$ (worst-case transition 0000 → 1111) and a 0.5-LSB settling criterion (either $\ln(30)/\omega_H = 1.05$ µs or the full-scale approximation $\ln(32)/\omega_H = 1.07$ µs). +1: correct method and $\beta = 16/31$, with a slightly different but stated settling criterion, or $\beta \approx 1/2$ used as an explicit approximation (≈ 1.08–1.10 µs). 0: right approach with an arithmetic slip. −2 (asserted as fact): $\beta = 1$ (≈ 0.54 µs), $\mathrm{GB}$ in hertz used directly as rad/s (≈ 6.6 µs), or a conversion time equated to one time constant (≈ 0.31 µs).
