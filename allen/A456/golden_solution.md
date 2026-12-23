# Golden Solution - A456

## Reference answer

$T \approx 1.99\ \mu\mathrm{s}$ (unrounded $1.986\ \mu\mathrm{s}$).

- Feedback factor $\beta = C/(C+C) = 1/2$, so with $A_{vd}(0)$ much larger than required for static accuracy ($\omega_a \ll \beta\,GB$), the closed-loop $-3\ \mathrm{dB}$ angular frequency is $\omega_H \approx \beta\,GB = 0.5 \times 2\pi \times 10^6\ \mathrm{rad/s} = \pi \times 10^6\ \mathrm{rad/s} \approx 3.142 \times 10^6\ \mathrm{rad/s}$, giving $v_{out}(t) = V_{REF}\left(1 - e^{-\omega_H t}\right)$ for $t \ge 0$.
- Settling within $0.5\ \mathrm{LSB} = V_{REF}/2^9$: $e^{-\omega_H T} \le 2^{-9} \Rightarrow T_{\min} = \dfrac{9\ln 2}{\omega_H} = \dfrac{9\ln 2}{\pi \times 10^6\ \mathrm{s^{-1}}} \approx 1.986\ \mu\mathrm{s} \approx 1.99\ \mu\mathrm{s}$.

## Grading notes

+2: 1.9–2.05 µs with β = 1/2 and settling to $2^{-9}$ (GB = 2π × 10⁶ rad/s). +1: correct method with a slightly different stated criterion (e.g. $2^{-8}$ giving 1.77 µs). 0: right approach with an arithmetic or unit slip, including GB = 1 MHz used as $10^6$ rad/s (the 2π of the Hz-to-rad/s conversion dropped, ≈ 12.5 µs) with β = 1/2 and the $2^{-9}$ criterion right. An answer that gives both 12.5 µs and 1.99 µs with the unit reading as the condition, without committing to 1.99 µs, is also 0, even if it prefers 12.5 µs. −2 (asserted as fact): β = 1 (≈ 0.99 µs) or one time constant used as the conversion time.
