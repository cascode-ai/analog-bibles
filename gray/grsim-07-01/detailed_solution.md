# Detailed solution - grsim-07-01

In the common-emitter small-signal stage of Fig. 7.2a, the emitter is grounded, the input voltage source $v_i$ drives the base through $R_S$, and the collector is loaded by $R_L$ to ac ground. We first extract the hybrid-$\pi$ parameters at the given bias, then apply the Miller approximation for part (a), derive the exact two-pole transfer function to evaluate the nondominant pole for part (b), and verify all poles, zeros, and frequency response against an ngspice linear simulation.

### Step 1 — Hybrid-$\pi$ small-signal parameters and low-frequency gain

Using the standard room-temperature thermal voltage $V_T = 26\ \mathrm{mV}$, with $V_A = \infty$ ($r_o \to \infty$) and $C_{cs} = 0$, the hybrid-$\pi$ elements at $I_C = 0.5\ \mathrm{mA}$ are

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} \approx 19.23\ \mathrm{mA/V}, \qquad r_\pi = \frac{\beta}{g_m} = \frac{200}{19.23\ \mathrm{mA/V}} = 10.4\ \mathrm{k\Omega}.
$$

From the unity-current-gain frequency $f_T = g_m/[2\pi(C_\pi + C_\mu)] = 500\ \mathrm{MHz}$:

$$
C_\pi + C_\mu = \frac{g_m}{2\pi f_T} = \frac{19.23\ \mathrm{mA/V}}{2\pi(500\ \mathrm{MHz})} \approx 6.121\ \mathrm{pF} \;\Rightarrow\; C_\pi = 6.121\ \mathrm{pF} - 0.30\ \mathrm{pF} \approx 5.82\ \mathrm{pF}.
$$

At low frequencies (capacitors open), the input voltage divider between $R_S + r_b = 5.3\ \mathrm{k\Omega}$ and $r_\pi = 10.4\ \mathrm{k\Omega}$ sets the internal base-emitter voltage $v_\pi$, while the collector gain from $v_\pi$ to $v_o$ is $-g_m R_L = -(19.23\ \mathrm{mA/V})(3\ \mathrm{k\Omega}) = -57.69$:

$$
A_0 = \frac{v_o}{v_i}\bigg|_{s=0} = -g_m R_L \frac{r_\pi}{R_S + r_b + r_\pi} = -(57.69)\frac{10.4\ \mathrm{k\Omega}}{5.3\ \mathrm{k\Omega} + 10.4\ \mathrm{k\Omega}} \approx -38.2 \quad (31.6\ \mathrm{dB}).
$$

### Step 2 — (a) Miller approximation for the $-3\ \mathrm{dB}$ frequency

Looking from the internal base node $b'$ toward the input, the Thévenin source resistance is

$$
R = (R_S + r_b) \parallel r_\pi = 5.3\ \mathrm{k\Omega} \parallel 10.4\ \mathrm{k\Omega} = \frac{5.3 \times 10.4}{5.3 + 10.4}\ \mathrm{k\Omega} \approx 3.51\ \mathrm{k\Omega}.
$$

Because $C_\mu$ bridges the internal base node $b'$ and the collector node $c$, whose low-frequency voltage gain is $v_o/v_\pi = -g_m R_L = -57.69$, the Miller approximation replaces $C_\mu$ at the input node with an equivalent capacitance to ground:

$$
C_M = C_\mu(1 + g_m R_L) = (0.30\ \mathrm{pF})(1 + 57.69) \approx 17.61\ \mathrm{pF}.
$$

Adding $C_\pi$ in parallel gives the total effective input capacitance $C_t = C_\pi + C_M = 5.82\ \mathrm{pF} + 17.61\ \mathrm{pF} = 23.43\ \mathrm{pF}$, and the resulting dominant-pole / $-3\ \mathrm{dB}$ frequency estimate:

$$
\omega_{-3\text{dB}} \approx \frac{1}{R C_t} = \frac{1}{(3.511\ \mathrm{k\Omega})(23.43\ \mathrm{pF})} = \frac{1}{82.26\ \mathrm{ns}} \approx 1.216 \times 10^7\ \mathrm{rad/s},
$$

$$
f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 1.93\ \mathrm{MHz}.
$$

### Step 3 — (b) Exact two-pole denominator and nondominant pole

To find the nondominant pole, replace the input network ($v_i$, $R_S + r_b$, $r_\pi$) by its Thévenin equivalent $v_{th} = v_i \cdot r_\pi/(R_S + r_b + r_\pi)$ in series with $R = (R_S + r_b)\parallel r_\pi$, and write KCL at the internal base node $b'$ and collector node $c$:

$$
\frac{v_\pi - v_{th}}{R} + s C_\pi v_\pi + s C_\mu (v_\pi - v_o) = 0, \qquad g_m v_\pi + \frac{v_o}{R_L} + s C_\mu (v_o - v_\pi) = 0.
$$

From the collector KCL, solve for $v_o$ in terms of $v_\pi$:

$$
v_o(1 + s R_L C_\mu) = -R_L(g_m - s C_\mu) v_\pi \;\Rightarrow\; v_o = -\frac{R_L(g_m - s C_\mu)}{1 + s R_L C_\mu} v_\pi.
$$

Substituting $v_o$ into the internal-base KCL $v_\pi\bigl[1 + s R(C_\pi + C_\mu)\bigr] - s R C_\mu v_o = v_{th}$ and multiplying through by $1 + s R_L C_\mu$ gives

$$
v_\pi\Bigl[(1 + s R_L C_\mu)\bigl(1 + s R(C_\pi + C_\mu)\bigr) + s R R_L C_\mu(g_m - s C_\mu)\Bigr] = (1 + s R_L C_\mu) v_{th}.
$$

Expanding the bracket shows that the $+s^2 R R_L C_\mu^2$ and $-s^2 R R_L C_\mu^2$ terms cancel identically:

$$
1 + s\bigl[R(C_\pi + C_\mu) + R_L C_\mu + g_m R R_L C_\mu\bigr] + s^2\bigl(R R_L C_\pi C_\mu + R R_L C_\mu^2 - R R_L C_\mu^2\bigr) = 1 + b_1 s + b_2 s^2.
$$

Substituting $v_\pi$ back into the expression for $v_o$ yields the exact small-signal voltage transfer function:

$$
\frac{v_o}{v_i}(s) = A_0 \frac{1 - s C_\mu/g_m}{1 + b_1 s + b_2 s^2},
$$

where

$$
b_1 = R\bigl[C_\pi + C_\mu(1 + g_m R_L)\bigr] + R_L C_\mu, \qquad b_2 = R R_L C_\pi C_\mu.
$$

Writing the denominator in factored form as $(1 - s/p_1)(1 - s/p_2) = 1 + (|p_1|^{-1} + |p_2|^{-1})s + (|p_1||p_2|)^{-1}s^2$ (for real LHP poles $p_1, p_2 < 0$) shows that the ratio $b_1/b_2$ equals the exact sum of the two pole magnitudes:

$$
|p_1| + |p_2| = \frac{b_1}{b_2} = \frac{1}{R_L C_\mu} + \frac{1}{R C_\pi} + \frac{1}{R_L C_\pi} + \frac{g_m}{C_\pi}.
$$

When the two poles are widely separated ($|p_2| \gg |p_1|$), $|p_2| \approx b_1/b_2$. Evaluating each term:

- $\dfrac{1}{R_L C_\mu} = \dfrac{1}{(3\ \mathrm{k\Omega})(0.30\ \mathrm{pF})} = 1.111 \times 10^9\ \mathrm{s^{-1}}$,
- $\dfrac{1}{R C_\pi} = \dfrac{1}{(3.511\ \mathrm{k\Omega})(5.821\ \mathrm{pF})} = 0.049 \times 10^9\ \mathrm{s^{-1}}$,
- $\dfrac{1}{R_L C_\pi} = \dfrac{1}{(3\ \mathrm{k\Omega})(5.821\ \mathrm{pF})} = 0.057 \times 10^9\ \mathrm{s^{-1}}$,
- $\dfrac{g_m}{C_\pi} = \dfrac{19.23\ \mathrm{mA/V}}{5.821\ \mathrm{pF}} = 3.304 \times 10^9\ \mathrm{s^{-1}}$.

Summing the four terms gives the nondominant pole magnitude:

$$
|p_2| \approx (1.111 + 0.049 + 0.057 + 3.304)\times 10^9\ \mathrm{s^{-1}} = 4.52 \times 10^9\ \mathrm{rad/s} \quad \left(\frac{|p_2|}{2\pi} \approx 720\ \mathrm{MHz}\right).
$$

Because $|p_2|/|p_1| \approx 374 \gg 1$, the dominant-pole separation assumption holds cleanly (the exact quadratic roots of $1 + b_1 s + b_2 s^2 = 0$ are $|p_1| = 1.206 \times 10^7\ \mathrm{rad/s}$ or $1.92\ \mathrm{MHz}$ and $|p_2| = 4.509 \times 10^9\ \mathrm{rad/s}$ or $718\ \mathrm{MHz}$). Physically, the $g_m/C_\pi$ term dominates because at high frequencies $C_\mu$ shorts collector to internal base, making the transistor behave like a diode of resistance $1/g_m$ in parallel with $C_\pi$. From the numerator $1 - s C_\mu/g_m$, there is also a right-half-plane (RHP) zero at

$$
z = +\frac{g_m}{C_\mu} = \frac{19.23\ \mathrm{mA/V}}{0.30\ \mathrm{pF}} = 6.41 \times 10^{10}\ \mathrm{rad/s} \quad (10.2\ \mathrm{GHz}),
$$

where the feedforward current through $C_\mu$ cancels the transconductance current $g_m v_\pi$.

### Step 4 — SPICE verification

The ngspice deck below implements the identical linear hybrid-$\pi$ model (`Vs` representing $v_i$, plus $R_S$, $r_b$, $r_\pi$, $C_\pi$, $C_\mu$, VCCS $g_m$, and $R_L$) and runs `.ac` and `.pz` analyses:

```spice
* grsim-07-01 CE stage, linear hybrid-pi
Vs  s  0  ac 1
RS  s  b  5k
Rb  b  bi 300
Rpi bi 0  10.4k
Cpi bi 0  5.821p
Cmu bi c  0.3p
Gm  c  0  bi 0 19.2308m
RL  c  0  3k
.ac dec 200 1k 100G
.pz s 0 c 0 vol pz
.end
```

![Magnitude response of the common-emitter stage showing the −3-dB dominant pole, nondominant pole, and right-half-plane zero](/q/grsim-07-01/solution-bode.svg)

| Quantity | Hand calculation | ngspice |
|---|---|---|
| Low-frequency gain $A_0$ | −38.2 (31.6 dB) | 31.6 dB |
| $-3\ \mathrm{dB}$ frequency | 1.93 MHz (Miller) | 1.915 MHz |
| Dominant pole $|p_1|$ | $1.22 \times 10^7\ \mathrm{rad/s}$ (1.93 MHz, Miller) | $1.206 \times 10^7\ \mathrm{rad/s}$ (1.92 MHz) |
| Nondominant pole $|p_2|$ | $4.52 \times 10^9\ \mathrm{rad/s}$ (720 MHz) | $4.51 \times 10^9\ \mathrm{rad/s}$ (718 MHz) |
| Zero $z$ | $6.41 \times 10^{10}\ \mathrm{rad/s}$ (10.2 GHz, RHP) | $6.41 \times 10^{10}\ \mathrm{rad/s}$ (10.2 GHz, RHP) |

The Miller estimate is within $\approx 1\%$ of the simulated $-3\ \mathrm{dB}$ frequency; it is slightly optimistic because it omits the output-node time constant $R_L C_\mu = 0.90\ \mathrm{ns}$ that appears in $b_1 = R C_t + R_L C_\mu = 82.26\ \mathrm{ns} + 0.90\ \mathrm{ns} = 83.16\ \mathrm{ns}$. The nondominant-pole approximation $|p_2| \approx b_1/b_2$ agrees with simulation within $0.3\%$. Because the common-emitter stage is inverting at low frequency ($A_0 < 0$) and the RHP zero adds extra phase lag rather than lead, the excess phase shift relative to the midband inversion ($\angle[A_v(j\omega)/A_0]$) approaches $-270^\circ$ only well above the $10.2\ \mathrm{GHz}$ zero, while the total output phase $\angle[v_o/v_i]$ runs from $+180^\circ$ toward $-90^\circ$ (or from $-180^\circ$ toward $-450^\circ$ unwrapped, already passing $-270^\circ$ around $25\ \mathrm{MHz}$).
