# Detailed solution - G304

The closed-loop poles are the roots of $1 + a(s)f(s) = 0$. The basic amplifier supplies two negative real poles, while $C_F$ makes the shunt-series feedback factor frequency dependent and introduces a loop-gain zero. Below we derive the feedback factor and sign convention, construct both root loci for $|f| \in [0, 0.01]$, solve for the closed-loop poles at the specified $R_F$ and $R_E$, and compute $|i_o/i_s|$ from $10\ \mathrm{kHz}$ to $100\ \mathrm{MHz}$.

### Step 1 — Feedback factor, signs, and loop gain

In the shunt-series topology of [Fig. 1], $i_s$ enters the base of $Q_1$ (common-emitter, inverting) while $i_o$ is defined entering the collector of $Q_2$ (whose base-voltage to collector-current gain is non-inverting). Thus the basic amplifier in [Fig. 2] is inverting, with low-frequency gain $a_0 = -4000$ (magnitude $4000$, as stated in the problem). With two negative real poles $p_1 = -2\pi(3\ \mathrm{MHz})$ and $p_2 = -2\pi(6\ \mathrm{MHz})$ (magnitudes $|p_1|/(2\pi) = 3\ \mathrm{MHz}$ and $|p_2|/(2\pi) = 6\ \mathrm{MHz}$), the basic-amplifier transfer function is
$$
a(s) = \frac{a_0}{\left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right)} = \frac{-4000}{\left(1 + \dfrac{s}{|p_1|}\right)\left(1 + \dfrac{s}{|p_2|}\right)} .
$$

For the shunt-series feedback network ($g$-parameter reverse current ratio $f(s) = i_{fb}/i_o|_{v_i=0}$, taking $i_{e2} \approx i_{c2} = i_o$), shorting the input node ($v_{b1} = 0$) causes $i_{e2}$ entering the emitter node to divide between $R_E$ and $Z_F = R_F \parallel (1/sC_F)$. The current returned out of port 1 toward $Q_1$'s base opposes $i_s$ (making $i_{fb}$ entering the feedback port negative):
$$
f(s) = -\frac{R_E}{R_E + Z_F} = -\frac{R_E}{R_E + R_F}\cdot\frac{1 + sR_FC_F}{1 + s\dfrac{R_ER_F}{R_E + R_F}C_F} = f_0\,\frac{1 + s/\omega_z}{1 + s/\omega_p} .
$$
Substituting $R_F = 5\ \mathrm{k\Omega}$, $R_E = 50\ \Omega$, and $C_F = 1.5\ \mathrm{pF}$ gives:
- Low-frequency feedback factor: $f_0 = -50/5050 = -0.009901$ ($|f_0| \approx 0.00990$).
- Feedback zero: $f_z = \omega_z/(2\pi) = 1/(2\pi R_FC_F) = 1/(2\pi \cdot 5\ \mathrm{k\Omega} \cdot 1.5\ \mathrm{pF}) = 21.22\ \mathrm{MHz}$ ($\approx 21.2\ \mathrm{MHz}$).
- Feedback pole: $f_p = \omega_p/(2\pi) = [(R_E + R_F)/R_E]\,f_z = 101\,f_z = 2.143\ \mathrm{GHz}$ ($\approx 2.14\ \mathrm{GHz}$), more than $20\times$ above $100\ \mathrm{MHz}$ and negligible for the root-locus sketch.

Because $a_0 < 0$ and $f_0 < 0$, the DC loop gain $T_0 = a_0 f_0$ is positive (negative feedback):
$$
T_0 = a_0 f_0 = (-4000)\left(-\frac{50}{5050}\right) = 39.60 \approx 39.6 ,
\qquad
A_0 = \frac{a_0}{1 + T_0} = \frac{-4000}{40.604} = -98.51 \approx -98.5 ,
$$
so $|A_0| = 98.5$ ($39.9\ \mathrm{dB}$). Note that reversing the reference arrow of $i_o$ flips both $a_0$ and $f_0$ to positive ($a_0 = +4000$, $f_0 = +0.00990$, $A_0 = +98.5$) while leaving $T(s) = a(s)f(s)$, the root loci, the pole locations, and $|i_o/i_s|$ completely unchanged. In the root-locus sweep below, $|f|$ (denoted $f$ in the prompt) varies from $0$ to $0.01$, corresponding to $T_0 = |a_0|\,|f|$ from $0$ to $40$.

The loop gain $T(s) = a(s)f(s)$ therefore has open-loop poles at $-3$ and $-6\ \mathrm{MHz}$ and, with $C_F$, a finite zero at $-21.22\ \mathrm{MHz}$ (neglecting the far pole at $-2.14\ \mathrm{GHz}$).

### Step 2 — Root locus without $C_F$

Define the scaled frequency variable $\tilde{s} = s/(2\pi)$ in MHz. With two open-loop poles ($-3$ and $-6\ \mathrm{MHz}$) and no zero, $1 + T(s) = 0$ becomes
$$
\left(1 + \frac{\tilde{s}}{3}\right)\left(1 + \frac{\tilde{s}}{6}\right) + T_0 = 0
\quad\Longrightarrow\quad
\tilde{s}^2 + (3 + 6)\tilde{s} + 18(1 + T_0) = 0 .
$$
The real-axis segment lies between $-3$ and $-6\ \mathrm{MHz}$. The poles meet at the midpoint $\tilde{s} = -4.50\ \mathrm{MHz}$ when the discriminant $9^2 - 72(1 + T_0) = 0$, i.e., at $T_0 = 1.5^2/18 = 0.125$ ($|f| = 0.125/4000 = 3.125 \times 10^{-5} \approx 3.1 \times 10^{-5}$). For larger $T_0$, the sum of the two roots stays fixed at $-9\ \mathrm{MHz}$, so the branches separate vertically along $\mathrm{Re}\,\tilde{s} = -4.5\ \mathrm{MHz}$, reaching $-4.5 \pm j26.8\ \mathrm{MHz}$ at the sweep limit $|f| = 0.01$ ($T_0 = 40$).

### Step 3 — Root locus with $C_F$

Neglecting the $2.14\ \mathrm{GHz}$ feedback pole, the loop-gain zero at $-f_z = -21.22\ \mathrm{MHz}$ modifies the characteristic equation to
$$
\left(1 + \frac{\tilde{s}}{3}\right)\left(1 + \frac{\tilde{s}}{6}\right) + T_0\left(1 + \frac{\tilde{s}}{f_z}\right) = 0
\quad\Longrightarrow\quad
\tilde{s}^2 + \left(9 + \frac{18\,T_0}{21.22}\right)\tilde{s} + 18(1 + T_0) = 0 .
$$
With two real poles and one real zero to their left, the real-axis segments are $[-6, -3]\ \mathrm{MHz}$ and $(-\infty, -21.22]\ \mathrm{MHz}$. The complex portion of the locus is a circle centered at the zero ($-21.22\ \mathrm{MHz}$) with radius
$$
R = \sqrt{(f_z - 3)(f_z - 6)} = \sqrt{(21.221 - 3)(21.221 - 6)} = 16.65\ \mathrm{MHz} \approx 16.7\ \mathrm{MHz} .
$$
Using unrounded intermediate values:
- **Break-away point:** $\tilde{s} = -21.22 + 16.65 = -4.57\ \mathrm{MHz}$, at $T_0 = 0.159 \approx 0.16$ ($|f| = 3.97 \times 10^{-5} \approx 4.0 \times 10^{-5}$).
- **Sweep limit ($|f| = 0.01$, $T_0 = 40$):** the poles move along the circle just past its top and bottom to $-21.5 \pm j16.7\ \mathrm{MHz}$ (specifically $-21.46 \pm j16.65\ \mathrm{MHz}$).
- **Re-entry point (beyond the requested range):** continuing to higher loop gain, the circle rejoins the real axis at $\tilde{s} = -21.22 - 16.65 = -37.87 \approx -37.9\ \mathrm{MHz}$ when $T_0 = 78.7 \approx 79$ ($|f| = 0.0197$); thereafter one branch approaches the zero at $-21.22\ \mathrm{MHz}$ and the other goes to $-\infty$.

Thus the feedback zero bends the root locus strongly away from the $j\omega$ axis into the left half-plane.

![Full s-plane root loci in s/2π (MHz) for |f| from 0 to 0.01: without CF, branches split vertically at −4.5 MHz to −4.5 ± j26.7 MHz at |f0| = 0.0099; with CF, branches follow a circle of radius 16.7 MHz centered at −21.2 MHz to −21.3 ± j16.7 MHz](/q/G304/solution-root-loci.svg)

### Step 4 — Closed-loop poles at $|f_0| = 0.00990$

Substituting the exact unrounded $T_0 = 4000 \times 50/5050 = 39.604$ into the two quadratics (with $\tilde{s} = s/(2\pi)$ in MHz):

| Case | $\tilde{s}$ coefficient (MHz) | Constant term ($\mathrm{MHz}^2$) | Poles $s/(2\pi)$ (MHz) | $f_n = \omega_n/(2\pi)$ | $Q$ |
|---|---|---|---|---|---|
| Without $C_F$ | $9.00$ | $730.9$ | $-4.5 \pm j26.7$ | $27.0\ \mathrm{MHz}$ | $3.0$ |
| With $C_F$ | $42.6$ | $730.9$ | $-21.3 \pm j16.7$ | $27.0\ \mathrm{MHz}$ | $0.63$ |

Specifically:
- **Without $C_F$:** $\tilde{s} = -4.50 \pm j\sqrt{730.87 - 4.50^2} = -4.50 \pm j26.66 \approx -4.5 \pm j26.7\ \mathrm{MHz}$, $f_n = \sqrt{730.87} = 27.03 \approx 27.0\ \mathrm{MHz}$, $Q = 27.03/9.00 = 3.00$.
- **With $C_F$:** $\tilde{s} = -21.30 \pm j\sqrt{730.87 - 21.30^2} = -21.30 \pm j16.65 \approx -21.3 \pm j16.7\ \mathrm{MHz}$, with the same $f_n = 27.0\ \mathrm{MHz}$, $Q = 27.03/42.59 = 0.635 \approx 0.63$ (angle $\arctan(16.65/21.30) = 38.0^\circ$ from the negative real axis). Thus $C_F$ leaves the natural frequency unchanged and only increases damping.

Including the $2.143\ \mathrm{GHz}$ feedback pole as well gives the exact cubic $(1 + \tilde{s}/3)(1 + \tilde{s}/6)(1 + \tilde{s}/2143) + 39.604(1 + \tilde{s}/21.221) = 0$, whose roots are $-21.47 \pm j16.79\ \mathrm{MHz}$ ($\approx -21.5 \pm j16.8\ \mathrm{MHz}$) and $-2.109\ \mathrm{GHz}$ ($\approx -2.11\ \mathrm{GHz}$), confirming the two-pole estimate.

### Step 5 — Closed-loop gain magnitude $|i_o/i_s|$

The closed-loop current gain is $A(s) = a(s)/[1 + a(s)f(s)]$. Because the $-21.22\ \mathrm{MHz}$ zero of $f(s)$ appears only in the denominator, it is **not** a zero of $i_o/i_s$ (a "phantom zero"). In the exact two-port model, $f(s)$'s pole at $-2.143\ \mathrm{GHz}$ creates a far closed-loop zero at $-2.143\ \mathrm{GHz}$ that nearly cancels the far closed-loop pole at $-2.109\ \mathrm{GHz}$. Over $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$, the transfer function is therefore well approximated by the two-pole low-pass form:
$$
\frac{i_o}{i_s}(s) \approx \frac{A_0}{1 + \dfrac{s}{Q\omega_n} + \dfrac{s^2}{\omega_n^2}},
\qquad
A_0 = -98.5\ (|A_0| = 98.5 = 39.9\ \mathrm{dB}),
\qquad
\frac{\omega_n}{2\pi} = 27.0\ \mathrm{MHz} .
$$

Representative magnitudes $|i_o/i_s|$ from the exact two-port $A(s) = a(s)/[1 + a(s)f(s)]$ (with $C_F$, the two-pole approximation above matches to within $1.5\%$ across $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$, giving $78.8$, $55.9$, $26.0$, and $7.1$ at $20$, $30$, $50$, and $100\ \mathrm{MHz}$):

| Frequency | $1\ \mathrm{MHz}$ | $5\ \mathrm{MHz}$ | $10\ \mathrm{MHz}$ | $20\ \mathrm{MHz}$ | $30\ \mathrm{MHz}$ | $50\ \mathrm{MHz}$ | $100\ \mathrm{MHz}$ |
|---|---|---|---|---|---|---|---|
| Without $C_F$ | $98.6$ | $102$ | $113$ | $191$ | $226$ | $39.4$ | $7.7$ |
| With $C_F$ | $98.5$ | $97.7$ | $94.7$ | $79.1$ | $56.4$ | $26.4$ | $7.2$ |

![Closed-loop current gain magnitude |io/is| on log scales from 10 kHz to 100 MHz: DC magnitude 98.5 (39.9 dB); without CF, resonant peak of 300 (+9.7 dB) at 26.3 MHz and −3 dB at 41.2 MHz; with CF, flat response with −3 dB at 24.2 MHz; both roll off at −40 dB/dec](/q/G304/solution-gain.svg)

- **Without $C_F$ ($Q = 3.00 > 1/\sqrt{2}$):** the gain is flat at $98.5$ ($39.9\ \mathrm{dB}$) up to a few MHz, peaks at $f_{\text{pk}} = f_n\sqrt{1 - 1/(2Q^2)} = 26.3\ \mathrm{MHz}$ to $|A|_{\text{pk}} = |A_0|\,Q/\sqrt{1 - 1/(4Q^2)} = 300$ ($+9.7\ \mathrm{dB}$ above DC), crosses $-3\ \mathrm{dB}$ at $41.2\ \mathrm{MHz}$, and rolls off at $-40\ \mathrm{dB/dec}$ ($7.7$ at $100\ \mathrm{MHz}$).
- **With $C_F$ ($Q = 0.635 < 1/\sqrt{2} \approx 0.707$):** the response is monotonically decreasing with no peaking, stays flat at $98.5$ through several MHz, falls $3\ \mathrm{dB}$ at $24.0\ \mathrm{MHz}$ ($24.2\ \mathrm{MHz}$ in the exact three-pole model), and rolls off at $-40\ \mathrm{dB/dec}$ ($7.1$ two-pole / $7.2$ exact three-pole at $100\ \mathrm{MHz}$).
