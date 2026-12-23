# Golden Solution - A272

## Reference answer

$\mathrm{GB} \approx 7.1\ \mathrm{MHz}$ ($7.14\ \mathrm{MHz}$, or $\omega_{GB} \approx 4.48 \times 10^7\ \mathrm{rad/s}$).

- Each input transistor in saturation carries half the tail current, $I_{D1} = I_5/2 = 22.85\ \mu\mathrm{A}$, giving $g_{m1} = \sqrt{2K'_N(W/L)_1(I_5/2)} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})} \approx 224.2\ \mu\mathrm{S}$ ($\approx 224\ \mu\mathrm{S}$).
- Under the dominant-pole Miller-compensation approximation (active mirror M3–M4 combining both input branches so the first-stage transconductance is $g_{m1}$, with the non-dominant pole and RHP zero above $\mathrm{GB}$), $\omega_{GB} = g_{m1}/C_c \approx 4.48 \times 10^7\ \mathrm{rad/s}$ and $\mathrm{GB} = \dfrac{g_{m1}}{2\pi C_c} = \dfrac{224.2\ \mu\mathrm{S}}{2\pi(5\ \mathrm{pF})} \approx 7.14\ \mathrm{MHz} \approx 7.1\ \mathrm{MHz}$.

## Grading notes

+2: 6.9–7.3 MHz (or 4.4–4.6 × 10⁷ rad/s converted to Hz) using $I_{D1} = I_5/2$ and $\mathrm{GB} = g_{m1}/(2\pi C_c)$. +1: correct value in rad/s only (4.4–4.6 × 10⁷ rad/s without converting to Hz), or a minor arithmetic/rounding slip. 0: correct formula with an arithmetic or other non-conceptual error in the bias current (excluding the full-$I_5$ error below). −2 (asserted as fact): $2\pi$ omitted so that 44.8 MHz is reported in Hz, the full tail current $I_5$ used instead of $I_5/2$ presented as final (≈ 10.1 MHz), or $\mathrm{GB} = g_{m6}/(2\pi C_c)$ (or $g_{m6}/C_c$).
