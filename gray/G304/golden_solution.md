# Golden Solution - G304

## Reference answer

With the reference directions in [Fig. 1] and [Fig. 2] ($i_s$ into $Q_1$'s base, $i_o$ into $Q_2$'s collector), the basic amplifier is inverting ($a_0 = -4000$, magnitude $4000$) and the shunt-series feedback factor is also negative:
$$
f(s) = -\frac{R_E}{R_E+R_F}\,\frac{1 + sR_FC_F}{1 + s\dfrac{R_ER_F}{R_E+R_F}C_F} .
$$
With $R_F = 5\ \mathrm{k\Omega}$, $R_E = 50\ \Omega$, and $C_F = 1.5\ \mathrm{pF}$:
- Low-frequency feedback factor: $f_0 = -R_E/(R_E + R_F) = -50/5050 = -0.00990$ ($|f_0| \approx 0.0099$).
- Feedback-network zero and pole: $f_z = 1/(2\pi R_FC_F) = 21.22\ \mathrm{MHz}$ ($\approx 21.2\ \mathrm{MHz}$) and $f_p = [(R_E + R_F)/R_E]\,f_z = 101\,f_z = 2.14\ \mathrm{GHz}$ (negligible across $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$).
- Low-frequency loop gain and closed-loop current gain: $T_0 = a_0 f_0 = (-4000)(-0.00990) = 39.6$ (positive, confirming negative feedback) and $A_0 = a_0/(1 + T_0) = -4000/40.60 = -98.5$ ($|A_0| = 98.5$, or $39.9\ \mathrm{dB}$). Reversing the $i_o$ reference direction flips both $a_0$ and $f_0$ to positive, yielding $A_0 = +98.5$ with identical loop gain, poles, and $|i_o/i_s|$.
- Loop-gain singularities: poles at $-3\ \mathrm{MHz}$ and $-6\ \mathrm{MHz}$; with $C_F$, an additional zero at $-21.2\ \mathrm{MHz}$ (plus the negligible far pole at $-2.14\ \mathrm{GHz}$).

Closed-loop pole positions (as $s/(2\pi)$ at $|f_0| = 0.00990$, $T_0 = 39.6$):
- Without $C_F$: $-4.5 \pm j26.7\ \mathrm{MHz}$ ($f_n = \omega_n/(2\pi) = 27.0\ \mathrm{MHz}$, $Q = 3.0$).
- With $C_F$: $-21.3 \pm j16.7\ \mathrm{MHz}$ ($f_n = \omega_n/(2\pi) = 27.0\ \mathrm{MHz}$, $Q = 0.63$, about $38^\circ$ from the negative real axis) from the two-pole characteristic equation; retaining the $2.14\ \mathrm{GHz}$ feedback pole shifts the dominant pair slightly to $-21.5 \pm j16.8\ \mathrm{MHz}$ and adds a far pole at $-2.11\ \mathrm{GHz}$ (nearly cancelled by a closed-loop zero at $-2.14\ \mathrm{GHz}$).

Root loci ($|f|$ from $0$ to $0.01$, i.e., $T_0$ from $0$ to $40$):
- Closed-loop characteristic equation (in $\mathrm{rad/s}$, with $|p_1|/(2\pi) = 3\ \mathrm{MHz}$, $|p_2|/(2\pi) = 6\ \mathrm{MHz}$, $\omega_z/(2\pi) = 21.22\ \mathrm{MHz}$): $s^2 + s(|p_1| + |p_2| + T_0|p_1||p_2|/\omega_z) + (1 + T_0)|p_1||p_2| = 0$ with $C_F$, and the same without the $T_0$ term in the $s$ coefficient when $C_F = 0$.
- Without $C_F$: real-axis segment between $-3$ and $-6\ \mathrm{MHz}$; poles meet and break away at $-4.50\ \mathrm{MHz}$ ($T_0 = 0.125$, $|f| = 3.1 \times 10^{-5}$) and split vertically along $\mathrm{Re}(s/2\pi) = -4.5\ \mathrm{MHz}$, reaching $-4.5 \pm j26.7\ \mathrm{MHz}$ at $|f_0| = 0.00990$ (high $Q$) and $-4.5 \pm j26.8\ \mathrm{MHz}$ at $|f| = 0.01$.
- With $C_F$: real-axis segments $[-6, -3]\ \mathrm{MHz}$ and $(-\infty, -21.22]\ \mathrm{MHz}$; break-away at $-4.57\ \mathrm{MHz}$ ($T_0 = 0.16$, $|f| = 4.0 \times 10^{-5}$); the complex branches follow a circle centered on the zero ($-21.22\ \mathrm{MHz}$) with radius $R = \sqrt{(21.22 - 3)(21.22 - 6)} = 16.65\ \mathrm{MHz} \approx 16.7\ \mathrm{MHz}$, reaching $-21.3 \pm j16.7\ \mathrm{MHz}$ at $|f_0| = 0.00990$ and $-21.5 \pm j16.7\ \mathrm{MHz}$ at $|f| = 0.01$. Continuing beyond the requested range, the circle rejoins the real axis at $-37.9\ \mathrm{MHz}$ at $T_0 = 78.7$ ($|f| = 0.0197$), after which one branch moves to the zero ($-21.22\ \mathrm{MHz}$) and the other to $-\infty$. The feedback zero bends the locus away from the $j\omega$ axis and raises damping.

![Full s-plane root loci in s/2π (MHz) for |f| from 0 to 0.01: without CF, branches split vertically at −4.5 MHz to −4.5 ± j26.7 MHz at |f0| = 0.0099; with CF, branches follow a circle of radius 16.7 MHz centered at −21.2 MHz to −21.3 ± j16.7 MHz](/q/G304/solution-root-loci.svg)

Gain magnitude $|i_o/i_s|$ ($10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$):
- Because $A(s) = a(s)/[1 + a(s)f(s)]$, the feedback zero at $-21.2\ \mathrm{MHz}$ appears only in the denominator and is not a zero of $i_o/i_s$ (a "phantom zero"); over $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$ the response has two dominant poles and no finite zero in band.
- Without $C_F$: flat at $98.5$ ($39.9\ \mathrm{dB}$) up to a few MHz, peaking to $\approx 300$ ($+9.7\ \mathrm{dB}$ above DC, $49.5\ \mathrm{dB}$ total) at $26.3\ \mathrm{MHz}$, $-3\ \mathrm{dB}$ at $41.2\ \mathrm{MHz}$, then rolling off at $-40\ \mathrm{dB/dec}$ ($7.7$ at $100\ \mathrm{MHz}$).
- With $C_F$: flat at $98.5$ with no peaking ($Q = 0.63 < 1/\sqrt{2}$), $-3\ \mathrm{dB}$ at $24.0\ \mathrm{MHz}$ (two-pole approximation; $24.2\ \mathrm{MHz}$ with the exact three-pole two-port expression), then rolling off at $-40\ \mathrm{dB/dec}$ ($7.1$ two-pole / $7.2$ exact three-pole at $100\ \mathrm{MHz}$).

![Closed-loop current gain magnitude |io/is| on log scales from 10 kHz to 100 MHz: DC magnitude 98.5 (39.9 dB); without CF, resonant peak of 300 (+9.7 dB) at 26.3 MHz and −3 dB at 41.2 MHz; with CF, flat response with −3 dB at 24.2 MHz; both roll off at −40 dB/dec](/q/G304/solution-gain.svg)

## Grading notes

+2: correct $T_0 \approx 40$ and $|A_0| \approx 98.5$ (accepting signed $A_0 \approx -98.5$ for the drawn $i_o$ arrow or positive $98.5$ as magnitude / outward $i_o$; the usual approximation $|f_0| \approx R_E/R_F = 0.01$, giving $T_0 = 40$ and $|A_0| \approx 97.6$, and neglecting the $2.14\ \mathrm{GHz}$ feedback-network pole are acceptable and not errors); locus without $C_F$ splitting vertically at $-4.5\ \mathrm{MHz}$; locus with $C_F$ bending around the feedback zero at $\approx -21\ \mathrm{MHz}$ (circle or equivalent description); closed-loop poles $\approx -4.5 \pm j27\ \mathrm{MHz}$ without and $\approx -21 \pm j17\ \mathrm{MHz}$ with $C_F$ ($\pm 10\%$); gain sketches showing $\approx 9\text{–}10\ \mathrm{dB}$ peaking near $26\text{–}27\ \mathrm{MHz}$ without $C_F$ and a flat, unpeaked response with $C_F$. +1: all main results right with one secondary item missing (e.g., no break-away values, or the gain sketch without quantitative labels). 0: one of the two cases (with/without $C_F$) right and the other wrong or missing. −2 (asserted as fact): the feedback zero treated as a zero of the closed-loop gain in a way that changes the conclusions, $C_F$ claimed to make the response more peaked, or closed-loop poles computed with the open-loop gain of $4000$ as the loop gain.
