# Detailed solution - G325

In the single-stage telescopic-cascode op amp of [Fig. 1], the load capacitor $C_L$ sets the dominant pole at the high-impedance output node, so the asymptotic unity-gain frequency is $g_{m1}/C_L$. The nondominant pole $p_2$ is set by an internal node and is independent of $C_L$. Requiring a $45^\circ$ phase margin places the unity-gain crossover at $|p_2|$, which directly determines $C_L$.

### Step 1 — Small-signal loop gain and poles

For a small differential input $v_{id} = v_{\mathrm{in}+} - v_{\mathrm{in}-}$, the matched input pair $M_1$–$M_2$ ($g_{m1} = g_{m2}$) produces differential half-currents $\pm g_{m1}v_{id}/2$. Through the NMOS cascode $M_{1A}$ and the 1:1 PMOS cascode current mirror $M_{3A}$–$M_3$–$M_4$–$M_{4A}$, the current from $M_1$ is mirrored into the output node in phase with the current from $M_2$–$M_{2A}$, giving a short-circuit output transconductance $G_m = g_{m1}$.

The output node sees the large cascode output resistance $R_o = R_{o,p} \parallel R_{o,n}$ and capacitance dominated by $C_L$. Hence the DC open-loop gain and dominant output pole are

$$
a_0 = g_{m1}R_o \gg 1, \qquad p_1 \approx -\frac{1}{R_o C_L}.
$$

With unity-gain negative feedback ($f = 1$), the two-pole loop gain is

$$
T(s) = f\,a(s) = a(s) = \frac{a_0}{(1 - s/p_1)(1 - s/p_2)} = \frac{a_0}{(1 + s/|p_1|)(1 + s/|p_2|)}.
$$

Because $a_0 \gg 1$, the dominant pole lies far below crossover ($|p_1| \ll |p_2|$). For $\omega \gg |p_1|$, $|1 + j\omega/|p_1|| \approx \omega/|p_1|$, so the loop gain reduces to

$$
T(j\omega) \approx \frac{a_0 |p_1|}{j\omega(1 + j\omega/|p_2|)} = \frac{g_{m1}/C_L}{j\omega(1 + j\omega/|p_2|)}.
$$

Along the $-20\ \mathrm{dB/dec}$ Bode asymptote (ignoring the rolloff of $p_2$), $|T(j\omega)|$ reaches unity at the extrapolated unity-gain frequency

$$
\omega_u \approx a_0 |p_1| = \frac{g_{m1}}{C_L}.
$$

The nondominant pole $|p_2| = 200\ \mathrm{Mrad/s}$ arises from an internal cascode or current-mirror node and does not depend on $C_L$.

### Step 2 — $45^\circ$ phase margin (Bode-asymptote rule)

For $\omega \gg |p_1|$, the dominant pole contributes approximately $-90^\circ$ of phase shift, so

$$
\angle T(j\omega) = -\tan^{-1}\!\left(\frac{\omega}{|p_1|}\right) - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right) \approx -90^\circ - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right).
$$

At the unity-gain crossover frequency $\omega_{gc}$, the phase margin is

$$
\mathrm{PM} = 180^\circ + \angle T(j\omega_{gc}) \approx 90^\circ - \tan^{-1}\!\left(\frac{\omega_{gc}}{|p_2|}\right).
$$

Achieving $\mathrm{PM} = 45^\circ$ therefore requires $\tan^{-1}(\omega_{gc}/|p_2|) = 45^\circ$, i.e., $\omega_{gc} = |p_2|$. Under the standard Bode-asymptote approximation ($\omega_{gc} \approx \omega_u = g_{m1}/C_L$):

$$
\frac{g_{m1}}{C_L} = |p_2| \quad\Rightarrow\quad C_L = \frac{g_{m1}}{|p_2|} = \frac{0.3 \times 10^{-3}\ \mathrm{A/V}}{200 \times 10^6\ \mathrm{rad/s}} = 1.5 \times 10^{-12}\ \mathrm{F} = 1.5\ \mathrm{pF}.
$$

Because $|p_2|$ is already given in $\mathrm{rad/s}$, no factor of $2\pi$ enters.

### Step 3 — Exact two-pole crossover check

At $\omega = |p_2|$, the nondominant pole also reduces the loop-gain magnitude by $|1 + j| = \sqrt{2}$ ($-3\ \mathrm{dB}$). Requiring the true unity-gain crossover to fall exactly at $\omega_{gc} = |p_2|$ (for $a_0 \gg 1$) gives

$$
|T(j|p_2|)| \approx \frac{g_{m1}/C_L}{|p_2|\sqrt{1 + 1^2}} = \frac{g_{m1}}{\sqrt{2}\,C_L |p_2|} = 1 \quad\Rightarrow\quad C_L = \frac{g_{m1}}{\sqrt{2}\,|p_2|} = \frac{1.5\ \mathrm{pF}}{\sqrt{2}} \approx 1.061\ \mathrm{pF} \approx 1.06\ \mathrm{pF}.
$$

Conversely, if the Bode-asymptote value $C_L = 1.5\ \mathrm{pF}$ is used ($\omega_u = |p_2|$), the true crossover satisfies $(\omega_{gc}/|p_2|)\sqrt{1 + (\omega_{gc}/|p_2|)^2} = 1$, which yields $\omega_{gc} = |p_2|\sqrt{(\sqrt{5} - 1)/2} \approx 0.786\,|p_2| \approx 157\ \mathrm{Mrad/s}$ and an actual phase margin of $\mathrm{PM} \approx 90^\circ - \tan^{-1}(0.786) \approx 51.8^\circ$ (slightly more conservative than $45^\circ$). (For a finite but realistic cascode DC gain such as $a_0 = 1000$, the exact $45^\circ$ value shifts only slightly, to $C_L \approx 1.056\ \mathrm{pF}$.)

Thus $C_L = 1.5\ \mathrm{pF}$ by the usual $\omega_u = |p_2|$ Bode-asymptote rule (giving $\mathrm{PM} \approx 51.8^\circ$), and $C_L \approx 1.06\ \mathrm{pF}$ ($1.061\ \mathrm{pF}$) for an exact two-pole $45^\circ$ phase margin.
