# Detailed solution - A320

With a nulling resistor shifting the Miller-compensation zero into the left half-plane to cancel the second pole, the open-loop frequency response reduces to the dominant pole plus the two higher poles. Imposing a $60^\circ$ phase margin in unity-gain feedback determines $\mathrm{GB}$, and $\mathrm{GB} = g_{m1}/C_c$ then gives $C_c$. Finally, we check the small shift obtained when evaluating the phase at the exact unity-gain crossover frequency.

### Step 1 — Open-loop transfer function and pole-zero cancellation

Before cancellation, the small-signal open-loop voltage gain of the compensated two-stage op amp has a dominant pole $p_1$, a second pole $p_2 = -10\times10^6\ \mathrm{rad/s}$, two higher poles $p_3 = p_4 = -100\times10^6\ \mathrm{rad/s} = -10^8\ \mathrm{rad/s}$, and the compensation zero $z_1$:

$$
A(s) = \frac{A_0\left(1 - \dfrac{s}{z_1}\right)}{\left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right)\left(1 - \dfrac{s}{p_3}\right)\left(1 - \dfrac{s}{p_4}\right)},
$$

where $A_0$ is the dc open-loop gain.

With a nulling resistor $R_z$ in series with $C_c$ across the inverting second stage (transconductance $g_{m\mathrm{II}}$), the compensation zero sits at

$$
z_1 = \frac{1}{C_c\left(\dfrac{1}{g_{m\mathrm{II}}} - R_z\right)}.
$$

When $R_z = 0$, $z_1 = +g_{m\mathrm{II}}/C_c$ lies in the right half-plane. Choosing $R_z > 1/g_{m\mathrm{II}}$ moves $z_1$ into the left half-plane; tuning $R_z$ so that $z_1 = p_2 = -10\times10^6\ \mathrm{rad/s}$ (while the constant load capacitance $C_L$ keeps $p_2 \approx -g_{m\mathrm{II}}/C_L$ fixed as $C_c$ is adjusted) cancels $(1 - s/z_1)$ against $(1 - s/p_2)$. The remaining open-loop transfer function is

$$
A(s) = \frac{A_0}{\left(1 - \dfrac{s}{p_1}\right)\left(1 + \dfrac{s}{10^8\ \mathrm{rad/s}}\right)^2}.
$$

Well above the dominant pole ($\omega \gg |p_1|$, assuming high dc gain $A_0 \gg 1$), $1 - j\omega/p_1 \approx j\omega/|p_1|$. Writing $\mathrm{GB} = A_0|p_1|$ gives

$$
A(j\omega) \approx \frac{\mathrm{GB}}{j\omega\left(1 + j\dfrac{\omega}{10^8\ \mathrm{rad/s}}\right)^2},
\qquad
\angle A(j\omega) \approx -90^\circ - 2\tan^{-1}\!\left(\frac{\omega}{10^8\ \mathrm{rad/s}}\right).
$$

### Step 2 — GB for a 60° phase margin

For unity-gain feedback ($\beta = 1$), the phase margin is $\mathrm{PM} = 180^\circ + \angle A(j\omega_u)$, where $\omega_u$ is the unity-gain crossover frequency. Under the standard textbook approximation $\omega_u \approx \mathrm{GB}$ (neglecting the small magnitude roll-off of the higher poles at $\omega = \mathrm{GB}$), setting $\mathrm{PM} = 60^\circ$ gives

$$
180^\circ - 90^\circ - 2\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 60^\circ
\;\Rightarrow\;
2\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 30^\circ
\;\Rightarrow\;
\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 15^\circ.
$$

Using the exact value $\tan 15^\circ = 2 - \sqrt{3} \approx 0.26795$,

$$
\mathrm{GB} = 10^8\tan 15^\circ \approx 26.795\times10^6\ \mathrm{rad/s} \approx 26.8\times10^6\ \mathrm{rad/s},
$$

which in hertz is

$$
f_{\mathrm{GB}} = \frac{\mathrm{GB}}{2\pi} = \frac{26.795\times10^6\ \mathrm{rad/s}}{2\pi} \approx 4.265\ \mathrm{MHz} \approx 4.26\ \mathrm{MHz}.
$$

### Step 3 — Compensation capacitor

In a Miller-compensated two-stage op amp, the dc gain is $A_0 = g_{m1}R_{\mathrm{I}}\,g_{m\mathrm{II}}R_{\mathrm{II}}$ and the Miller-multiplied dominant pole is $|p_1| \approx (g_{m\mathrm{II}}R_{\mathrm{I}}R_{\mathrm{II}}C_c)^{-1}$, so $\mathrm{GB} = A_0|p_1| = g_{m1}/C_c$. Substituting $g_{m1} = 500\ \mu\mathrm{A/V} = 500\ \mu\mathrm{S}$ and the unrounded $\mathrm{GB} \approx 26.795\times10^6\ \mathrm{rad/s}$ yields

$$
C_c = \frac{g_{m1}}{\mathrm{GB}} = \frac{500\times10^{-6}\ \mathrm{S}}{26.795\times10^6\ \mathrm{rad/s}} \approx 18.66\ \mathrm{pF} \approx 18.7\ \mathrm{pF}.
$$

### Step 4 — Exact unity-gain crossover check

Because the two higher poles at $-10^8\ \mathrm{rad/s}$ also reduce the open-loop gain magnitude near crossover, one can alternatively enforce both $\angle A(j\omega_u) = -120^\circ$ and $|A(j\omega_u)| = 1$ simultaneously at the true unity-gain frequency $\omega_u$. The phase condition still fixes $\omega_u = 10^8\tan 15^\circ \approx 26.795\ \mathrm{Mrad/s}$ ($4.26\ \mathrm{MHz}$), where the two higher poles attenuate the magnitude by

$$
\left|1 + j\frac{\omega_u}{10^8\ \mathrm{rad/s}}\right|^2 = 1 + \tan^2 15^\circ = \sec^2 15^\circ \approx 1.0718 \quad (-0.60\ \mathrm{dB}).
$$

Imposing $|A(j\omega_u)| = \dfrac{\mathrm{GB}}{\omega_u\sec^2 15^\circ} = 1$ therefore requires

$$
\mathrm{GB} = \frac{g_{m1}}{C_c} = \omega_u\sec^2 15^\circ \approx 28.72\times10^6\ \mathrm{rad/s} \approx 28.7\ \mathrm{Mrad/s}\ (4.57\ \mathrm{MHz}),
$$

$$
C_c = \frac{g_{m1}}{\mathrm{GB}} = \frac{500\times10^{-6}\ \mathrm{S}}{28.72\times10^6\ \mathrm{rad/s}} \approx 17.41\ \mathrm{pF} \approx 17.4\ \mathrm{pF}.
$$

Conversely, keeping the standard textbook design $\mathrm{GB} \approx 26.8\ \mathrm{Mrad/s}$ ($C_c \approx 18.7\ \mathrm{pF}$) lowers the actual crossover frequency slightly to $\omega_u \approx 25.2\ \mathrm{Mrad/s}$, giving a slightly conservative phase margin of $\mathrm{PM} \approx 61.7^\circ$.
