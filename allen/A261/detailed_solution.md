# Detailed solution - A261

Model the three closely grouped higher-order poles as three coincident left-half-plane (LHP) poles at $p_2 \approx p_3 \approx p_4 = -1\times 10^9\ \mathrm{rad/s}$, each contributing its own phase lag. Under unity feedback ($F = 1$), the open-loop transfer function is

$$
A_v(s) = \frac{A_v(0)}{(1 - s/p_1)(1 + s/10^9)^3}.
$$

In the standard dominant-pole approximation, the unity-gain crossover frequency is approximated by the gain-bandwidth product $\omega_u \approx GB = A_v(0)|p_1|$ (neglecting the small magnitude attenuation of the higher-order poles at $\omega = GB$). The phase-margin specification then fixes $GB$, the dc gain places $p_1$, and the output resistance converts $|p_1|$ into $C_L$.

### Step 1 — GB for a 60° phase margin

With unity feedback and large dc gain ($A_v(0) = 10^4$, so $\arctan(GB/|p_1|) = \arctan(10^4) = 89.994^\circ \approx 90^\circ$), the dominant pole contributes approximately $90^\circ$ of phase lag at $\omega = GB$, and each of the three higher-order poles contributes $\arctan(GB/10^9)$:

$$
\Phi_M = 180^\circ - 90^\circ - 3\arctan\!\left(\frac{GB}{10^9\ \mathrm{rad/s}}\right) = 60^\circ
\quad\Rightarrow\quad
\arctan\!\left(\frac{GB}{10^9\ \mathrm{rad/s}}\right) = 10^\circ.
$$

Solving for $GB$ (keeping unrounded intermediate digits for subsequent steps):

$$
GB = 10^9\tan 10^\circ\ \mathrm{rad/s} = 1.7633\times 10^8\ \mathrm{rad/s},\qquad
f_{GB} = \frac{GB}{2\pi} = 28.06\ \mathrm{MHz} \approx 28.1\ \mathrm{MHz}.
$$

### Step 2 — Dominant pole

A low-frequency voltage gain of $80\ \mathrm{dB}$ corresponds to $A_v(0) = 10^{80/20} = 10^4\ \mathrm{V/V}$. Using $GB = A_v(0)|p_1|$,

$$
|p_1| = \frac{GB}{A_v(0)} = \frac{1.7633\times 10^8\ \mathrm{rad/s}}{10^4} = 1.7633\times 10^4\ \mathrm{rad/s},
$$

so the LHP dominant pole lies at

$$
p_1 \approx -1.76\times 10^4\ \mathrm{rad/s}
\qquad
\left(\frac{|p_1|}{2\pi} = 2.81\ \mathrm{kHz}\right).
$$

### Step 3 — Load capacitance

In a self-compensated op amp, the dominant pole is formed by the output resistance $R_{out}$ and the load capacitance $C_L$ (neglecting other output capacitance), giving $p_1 = -1/(R_{out}C_L)$, or $|p_1| = 1/(R_{out}C_L)$:

$$
C_L = \frac{1}{R_{out}|p_1|}
= \frac{1}{(10\ \mathrm{M\Omega})(1.7633\times 10^4\ \mathrm{rad/s})}
= 5.671\ \mathrm{pF} \approx 5.67\ \mathrm{pF}.
$$

### Step 4 — Sanity check and exact four-pole crossover

A larger $C_L$ moves $p_1$ and $GB$ lower, increasing the phase margin; a smaller $C_L$ pushes $GB$ closer to the pole cluster at $-1\times 10^9\ \mathrm{rad/s}$ and erodes the margin.

To check the $\omega_u \approx GB$ approximation quantitatively, note that at $\omega = GB = 1.7633\times 10^8\ \mathrm{rad/s}$ the three higher-order poles reduce the loop-gain magnitude by

$$
\left[1 + \left(\frac{GB}{10^9}\right)^2\right]^{-3/2} = \cos^3 10^\circ = 0.9551 \quad (-0.40\ \mathrm{dB}).
$$

Consequently, with $C_L = 5.67\ \mathrm{pF}$ the true unity-gain crossover sits slightly lower at $\omega_u = 1.690\times 10^8\ \mathrm{rad/s}$ ($f_u = 26.9\ \mathrm{MHz}$), yielding a slightly conservative phase margin of $\Phi_M = 61.2^\circ$. Conversely, solving the exact four-pole conditions $|A_v(j\omega_u)| = 1$ and $\Phi_M(\omega_u) = 60.0^\circ$ simultaneously gives $\omega_u = 1.764\times 10^8\ \mathrm{rad/s}$ ($f_u = 28.1\ \mathrm{MHz}$), extrapolated $GB = A_v(0)|p_1| \approx \omega_u/\cos^3 10^\circ = 1.847\times 10^8\ \mathrm{rad/s}$ ($29.4\ \mathrm{MHz}$), $p_1 = -1.85\times 10^4\ \mathrm{rad/s}$ ($|p_1|/(2\pi) = 2.94\ \mathrm{kHz}$), and $C_L = 5.42\ \mathrm{pF}$ (about $4.5\%$ smaller).
