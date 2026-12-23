# Golden Solution - G288

## Reference answer

Loop gain $T(j\omega) = \dfrac{10}{(1+jx)(1+jx/2)(1+jx/4)}$, where $x = \omega/(2\pi \times 1\ \mathrm{MHz})$ is the frequency in MHz and $T_0 = a_0 f = 200 \times 0.05 = 10$.

Key points of the Nyquist plot (polar plot of $T(j\omega)$ for $\omega$ from $0$ to $\infty$, closed by its complex-conjugate mirror branch for $\omega < 0$):
- $x = 0$: $T = 10\angle 0^\circ$ (starts on the positive real axis).
- $0.5\ \mathrm{MHz}$: $8.61\angle -47.7^\circ$; $1\ \mathrm{MHz}$: $6.14\angle -85.6^\circ$.
- Crosses the negative imaginary axis at $x = \sqrt{8/7} \approx 1.07\ \mathrm{MHz}$ with $T = -j5.82$.
- $2\ \mathrm{MHz}$: $2.83\angle -135^\circ$; $3\ \mathrm{MHz}$: $1.40\angle -164.7^\circ$.
- Unity gain $|T| = 1$ at $3.54\ \mathrm{MHz}$, where $\angle T = -176.3^\circ$ (phase margin $\approx 3.7^\circ$).
- Crosses the negative real axis at $f_{180} = \sqrt{14}\ \mathrm{MHz} \approx 3.74\ \mathrm{MHz}$ with $T = -8/9 \approx -0.889$.
- $5\ \mathrm{MHz}$: $0.455\angle -198.2^\circ$; then spirals into the origin, approaching it tangent to the $+j$ axis with phase $\to -270^\circ$.

![Nyquist plot of the loop gain from 10 on the positive real axis, clockwise through −j5.82 at 1.07 MHz and the negative real axis at −0.889 into the origin](/q/G288/solution-nyquist.svg)

![Zoom near −1: the locus crosses the negative real axis at −0.889, just to the right of the critical point, and crosses the unit circle at 3.54 MHz](/q/G288/solution-nyquist-zoom.svg)

Stability: all open-loop poles lie in the open left half-plane ($P = 0$), and the locus crosses the negative real axis at $-8/9 \approx -0.889$, strictly to the right of the critical point $-1$. Hence $-1$ is not encircled ($N = 0$), and the feedback amplifier is **stable**. However, it is barely stable with very small stability margins: gain margin $1/(8/9) = 9/8 = 1.125 \approx 1.02\ \mathrm{dB}$ ($\approx 1.0\ \mathrm{dB}$) and phase margin $\approx 3.7^\circ$, so the closed-loop response is strongly peaked and exhibits severe ringing.

Derivation of the real-axis crossing: with $s$ normalized to $2\pi \times 1\ \mathrm{MHz}$, the denominator of $T(s)$ is $(1+s)(1+s/2)(1+s/4) = (s^3 + 7s^2 + 14s + 8)/8$. At $s = jx$, this becomes $[(8 - 7x^2) + jx(14 - x^2)]/8$. The imaginary part vanishes at $x = \sqrt{14} \approx 3.74$, where $8 - 7x^2 = 8 - 7 \times 14 = -90$, so $T(j\sqrt{14}) = 10 \times 8/(-90) = -8/9 \approx -0.889$.

## Grading notes

- +2: correct Nyquist shape (starts at $10$ on the positive real axis, moves clockwise through the fourth, third, and second quadrants, and enters the origin tangent to the $+j$ axis / $-270^\circ$ direction), negative-real-axis crossing at $\approx -0.89$ ($\pm 0.03$) near $3.7\ \mathrm{MHz}$, and the conclusion "stable because $-1$ is not encircled", noting the small stability margins. Notation slips that change no value (e.g., $\omega$ and $f$, or rad/s and Hz, mixed in a label or in the normalization of an optional Routh check while the numbers are computed consistently) are trivial and do not lower +2.
- +1: correct crossing value and conclusion with a sketchy or partly wrong shape, or crossing value off by a slip (but still $> -1$) with a sound argument.
- 0: correct method with an arithmetic slip that puts the crossing beyond $-1$ while the reasoning is otherwise right, or the right conclusion with no supporting calculation.
- −2 (asserted as fact): "unstable", a crossing beyond $-1$ from a wrong formula, or stability judged from $T_0 > 1$ alone.
