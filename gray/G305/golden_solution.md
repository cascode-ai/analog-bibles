# Golden Solution - G305

## Reference answer

(Positions given as $s/2\pi$.)
- $f = 10^{-3}$ ($T_0 = 100$): poles at −9.92 kHz and −122.2 kHz; zero at −100 kHz.
- $f = 1$ ($T_0 = 10^5$): poles at −99.83 kHz and −12.02 MHz; zero at −100 kHz (a nearly cancelling pole-zero doublet; the response is essentially single-pole at 12 MHz with a small slow-settling component).

Root locus: the loop gain has poles at −100 Hz and −120 kHz and a zero at −100 kHz. The real axis is on the locus between −100 Hz and −100 kHz and to the left of −120 kHz. Over the requested range $f \in [0, 1]$, branch 1 moves left from −100 Hz and ends at −99.83 kHz (just short of the zero at −100 kHz, which it approaches as $f \to \infty$), and branch 2 moves left from −120 kHz and ends at −12.02 MHz (continuing toward $-\infty$ as $f \to \infty$); the poles stay real for all $f$ (no break-away). The zeros of the closed-loop gain are the zeros of $a(s)$, so −100 kHz is a zero for every $f$.

![Root locus on the negative real axis (log-spaced |σ/2π|) with linear zooms near −120 kHz and −100 kHz: solid segments for f ∈ [0, 1] ending at −99.83 kHz and −12.02 MHz, dashed continuation for f > 1](/q/G305/solution-root-locus.svg)

Closed-loop poles from $(1 + s/\omega_1)(1 + s/\omega_2) + T_0(1 + s/\omega_z) = 0$ (in kHz units: $s^2/12 + s(10.008 + T_0/100) + (1 + T_0) = 0$):
- $T_0 = 100$: $s^2 + 132.1s + 1212 = 0$ → −9.92, −122.2 kHz.
- $T_0 = 10^5$: $s^2 + 12{,}120.1s + 1.200 \times 10^6 = 0$ → −99.83 kHz, −12.02 MHz.

## Grading notes

+2: correct all-real locus with no break-away — either bounded to the requested $f \in [0, 1]$ interval (branch 1 from −100 Hz to −99.83 kHz and branch 2 from −120 kHz to −12.02 MHz) or drawn as the standard $f \to \infty$ locus (from −100 Hz to the −100 kHz zero and from −120 kHz to $-\infty$), provided the $f = 1$ closed-loop poles are clearly marked — and both sets of poles within ±3% with the zero at −100 kHz for both values of $f$. +1: correct poles and zero with a sketch lacking justification (or missing the $f = 1$ endpoints on the sketch), or a correct sketch with one pole set slightly off. 0: correct locus but pole values wrong by a setup slip, or zero of the closed loop omitted while the poles are right. −2 (asserted as fact): complex closed-loop poles, the zero claimed to move or disappear with feedback, or a branch from −100 Hz going to $-\infty$.
