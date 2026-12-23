# Detailed solution - A456

With ample dc gain ($A_{vd}(0)$ much larger than the static-accuracy requirement), the static gain error is negligible and the conversion time is limited by the op amp's finite bandwidth. We derive the closed-loop transfer function of the capacitive inverting stage from charge conservation at the inverting input, obtain its step response, and solve for the time when the dynamic settling error drops to $0.5\ \mathrm{LSB}$.

### Step 1 — Closed-loop transfer function

At $t = 0$, the switch applies a negative step $v_{in}(t) = -V_{REF}\,u(t)$ (i.e., $V_{in}(s) = -V_{REF}/s$) to the left plate of the input capacitor $C$. Because both capacitors start discharged and the op amp draws zero input current, KCL (equivalently, charge conservation) at the inverting input node gives

$$
sC\big(V_-(s) - V_{in}(s)\big) + sC\big(V_-(s) - V_{out}(s)\big) = 0
\;\Longrightarrow\;
V_-(s) = \frac{V_{in}(s) + V_{out}(s)}{2}.
$$

With the non-inverting input grounded, the op amp satisfies $V_{out}(s) = -A_{vd}(s)\,V_-(s)$, or $V_-(s) = -V_{out}(s)/A_{vd}(s)$. Substituting this into the node equation yields

$$
\frac{V_{out}(s)}{V_{in}(s)} = -\frac{C}{C}\cdot\frac{A_{vd}(s)\beta}{1 + A_{vd}(s)\beta}, \qquad \beta = \frac{C}{C + C} = \frac{1}{2},
$$

where $\beta = 1/2$ is the capacitive feedback factor. Substituting the single-pole op amp model $A_{vd}(s) = GB/(s + \omega_a)$ gives

$$
\frac{V_{out}(s)}{-V_{in}(s)} = \frac{A_{vd}(s)\beta}{1 + A_{vd}(s)\beta}
= \frac{\beta\,GB}{s + \omega_a + \beta\,GB}
\approx \frac{\omega_H}{s + \omega_H}, \qquad
\omega_H = \omega_a + \beta\,GB \approx \beta\,GB.
$$

Because $A_{vd}(0)$ is much larger than needed for 8-bit $\pm 0.5\ \mathrm{LSB}$ static accuracy (which requires $A_{vd}(0) \ge 1022$, i.e., $A_{vd}(0)\beta \ge 511$), we have both negligible static gain error $1/\big(1 + A_{vd}(0)\beta\big) \ll 2^{-9}$ and $\omega_a = GB/A_{vd}(0) \ll \beta\,GB$, justifying $\omega_H \approx \beta\,GB$.

### Step 2 — Numerical pole and step response

$GB = 1\ \mathrm{MHz}$ is specified in hertz, so in angular frequency $GB = 2\pi \times 10^6\ \mathrm{rad/s}$ and

$$
\omega_H = \frac{1}{2}\left(2\pi \times 10^6\ \mathrm{rad/s}\right) = \pi \times 10^6\ \mathrm{rad/s} \approx 3.142 \times 10^6\ \mathrm{rad/s},
\qquad
\tau = \frac{1}{\omega_H} = \frac{1}{\pi}\ \mu\mathrm{s} \approx 0.318\ \mu\mathrm{s}.
$$

With $V_{in}(s) = -V_{REF}/s$, the output Laplace transform is $V_{out}(s) = \dfrac{V_{REF}}{s}\cdot\dfrac{\omega_H}{s + \omega_H}$, so for $t \ge 0$ the output rises monotonically from $0$ toward its final value $V_{REF}$ (full scale) as

$$
v_{out}(t) = V_{REF}\left(1 - e^{-\omega_H t}\right).
$$

### Step 3 — Settling to ±0.5 LSB

For an 8-bit DAC with full-scale reference $V_{REF}$, $1\ \mathrm{LSB} = V_{REF}/2^8$, so $0.5\ \mathrm{LSB} = V_{REF}/2^9$. The remaining settling error $V_{REF} - v_{out}(T) = V_{REF}\,e^{-\omega_H T}$ must not exceed $0.5\ \mathrm{LSB}$:

$$
V_{REF}\,e^{-\omega_H T} \le \frac{V_{REF}}{2^9}
\;\Longrightarrow\;
e^{-\omega_H T} \le 2^{-9}
\;\Longrightarrow\;
T \ge \frac{9\ln 2}{\omega_H} = \frac{9\ln 2}{\pi \times 10^6\ \mathrm{s^{-1}}} \approx 1.986\ \mu\mathrm{s} \approx 1.99\ \mu\mathrm{s}.
$$

Thus the minimum conversion time is $T_{\min} \approx 1.99\ \mu\mathrm{s}$ (about $2\ \mu\mathrm{s}$), corresponding to $9\ln 2 \approx 6.24$ closed-loop time constants.
