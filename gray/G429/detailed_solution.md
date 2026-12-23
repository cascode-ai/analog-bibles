# Detailed solution - G429

By differential symmetry, the differential-mode (DM) half-circuit during the $\phi_1$-high phase reduces to a single-pole transconductance stage loaded by $C_L$ and the capacitive feedback network. Because the DM return ratio has a single pole and a dc value far above 1, its unity-gain frequency is $\omega_r \approx g_{m1}f/C_{L\mathrm{eff}}$, where $f$ is the capacitive feedback factor and $C_{L\mathrm{eff}}$ is the total capacitance on the output node with the loop broken. Solve for the required $C_{L\mathrm{eff}}$, then subtract the loading contributed by the feedback network.

### Step 1 — DM half-circuit, feedback factor, and return ratio

To find the DM return ratio, set the independent input sources to zero ($v_{s1} = v_{s2} = 0$). When $\phi_1$ is high (and $\phi_2$ is low), the source side of $C_1$ is grounded in the DM half-circuit, so $C_1$ sits in parallel with the op-amp input capacitance $C_{ia}$ to DM ground, while $C_2$ connects the op-amp output node back to the corresponding input node (negative feedback: upper $-$ input to upper $+$ output $V_{o1}$, and lower $+$ input to lower $-$ output $V_{o2}$).

Break the loop at the DM half-circuit controlled current source $g_{m1}v_{in}$ and inject a test current $i_t$ from the output node to DM ground. Because the op-amp input node connects only to capacitors ($C_2$ to the output, $C_1 + C_{ia}$ to DM ground), KCL at the input node gives a frequency-independent capacitive voltage divider:

$$
f = \frac{v_{in}}{v_{out}} = \frac{C_2}{C_2 + C_1 + C_{ia}} = \frac{4\ \mathrm{pF}}{4\ \mathrm{pF} + 4\ \mathrm{pF} + 2.58\ \mathrm{pF}} = \frac{4}{10.58} \approx 0.3781.
$$

At the output node, $i_t$ drives $R_{odh} = a_{dm0}/g_{m1} = 1280/(30\ \mathrm{mA/V}) \approx 42.67\ \mathrm{k\Omega}$ in parallel with the total capacitance $C_{L\mathrm{eff}}$ (no finite zero enters the return ratio). Hence the DM return ratio is strictly single-pole:

$$
\mathcal{R}_{dm}(j\omega) = \frac{g_{m1}R_{odh}f}{1 + j\omega R_{odh}C_{L\mathrm{eff}}} = \frac{a_{dm0}f}{1 + j\omega R_{odh}C_{L\mathrm{eff}}}.
$$

Its dc value is $\mathcal{R}_{dm0} = a_{dm0}f = 1280 \times (4/10.58) \approx 483.9 \gg 1$. Setting $|\mathcal{R}_{dm}(j\omega_r)| = 1$ yields

$$
\omega_r = \frac{\sqrt{\mathcal{R}_{dm0}^2 - 1}}{R_{odh}C_{L\mathrm{eff}}} = \frac{g_{m1}f}{C_{L\mathrm{eff}}}\sqrt{1 - \frac{1}{\mathcal{R}_{dm0}^2}} \approx \frac{g_{m1}f}{C_{L\mathrm{eff}}}.
$$

Since $1/(2\mathcal{R}_{dm0}^2) \approx 2.1 \times 10^{-6}$, the high-gain approximation is virtually exact.

### Step 2 — Required output-node capacitance

Using the unrounded feedback factor $f = 4/10.58$ for $\omega_r = 1.0 \times 10^{9}\ \mathrm{rad/s}$:

$$
C_{L\mathrm{eff}} = \frac{g_{m1}f}{\omega_r} = \frac{(30\ \mathrm{mA/V})(4/10.58)}{1.0 \times 10^{9}\ \mathrm{rad/s}} \approx 11.342\ \mathrm{pF}.
$$

(Evaluating the exact expression $\sqrt{\mathcal{R}_{dm0}^2 - 1}/(\omega_r R_{odh})$ likewise gives $11.342\ \mathrm{pF}$.)

### Step 3 — Subtract the feedback-network loading

With the loop broken, the output node sees $C_L$ in parallel with the series combination of $C_2$ and $(C_1 + C_{ia})$:

$$
C_{\mathrm{fb}} = \frac{C_2(C_1 + C_{ia})}{C_2 + C_1 + C_{ia}} = \frac{(4\ \mathrm{pF})(6.58\ \mathrm{pF})}{10.58\ \mathrm{pF}} \approx 2.488\ \mathrm{pF},
$$

so $C_{L\mathrm{eff}} = C_L + C_{\mathrm{fb}}$, and therefore

$$
C_L = C_{L\mathrm{eff}} - C_{\mathrm{fb}} = 11.342\ \mathrm{pF} - 2.488\ \mathrm{pF} = 8.854\ \mathrm{pF} \approx 8.85\ \mathrm{pF}.
$$

### Step 4 — Consistency check

With $C_L = 8.854\ \mathrm{pF}$, the total output capacitance is $C_{L\mathrm{eff}} = 11.342\ \mathrm{pF}$ and the dominant pole of the return ratio lies at $\omega_{p1} = 1/(R_{odh}C_{L\mathrm{eff}}) \approx 2.07\ \mathrm{Mrad/s} \ll \omega_r = 1.0\ \mathrm{Grad/s}$ ($\omega_r/\omega_{p1} \approx 483.9$), confirming that the return ratio rolls off at $-20\ \mathrm{dB/decade}$ well before reaching unity at $1.0\ \mathrm{Grad/s}$.
