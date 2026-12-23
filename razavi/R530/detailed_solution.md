# Detailed solution - R530

**Approach.** A 45° phase margin in a two-pole loop means $|\beta H|$ crosses unity exactly at the nondominant pole. Doubling $C_L$ halves that pole, so the crossover must move down to the new pole: the dominant pole must be halved, which with Miller compensation means doubling $C_C$.

### Step 1 — The original design condition

With the dominant pole far below the crossover,

$$|\beta H(j\omega)| \approx \frac{\omega_T}{\omega\sqrt{1 + (\omega/\omega_{p2})^2}},\qquad \angle\beta H(j\omega) \approx -90^\circ - \tan^{-1}\frac{\omega}{\omega_{p2}},$$

where $\omega_T = \beta A_0\omega_{p1}$ is the loop gain-bandwidth product (the extrapolated $-20\ \text{dB/dec}$ unity-gain frequency). The phase margin is 45° when the actual gain crossover lies at $\omega_c = \omega_{p2}$ ($\tan^{-1}1 = 45^\circ$), and the magnitude condition there gives

$$\frac{\omega_T}{\omega_{p2}\sqrt{2}} = 1 \quad\Longrightarrow\quad \omega_T = \sqrt{2}\,\omega_{p2},\qquad\text{i.e.}\qquad \omega_{p1} = \frac{\sqrt{2}\,\omega_{p2}}{\beta A_0}.$$

The required dominant pole is proportional to the output pole. (Under the straight-line Bode asymptote convention $\omega_T \approx \omega_{p2}$, the same proportionality $\omega_{p1} \propto \omega_{p2}$ holds.)

### Step 2 — Effect of doubling $C_L$

The Miller-compensated output pole is

$$\omega_{p2} \approx \frac{g_{m2}C_C}{C_EC_C + C_EC_L + C_CC_L} = \frac{g_{m2}}{C_L + C_E + C_EC_L/C_C} \approx \frac{g_{m2}}{C_L}\qquad(C_C,\,C_L \gg C_E),$$

with $C_E$ the capacitance at the first-stage output. (In a non-Miller two-stage op amp with second-stage output resistance $R_L$, the output pole is simply $\omega_{p2} = 1/(R_L C_L)$.) Doubling $C_L$ gives

$$\omega'_{p2} \approx \frac{g_{m2}}{2C_L} = \frac{\omega_{p2}}{2}.$$

The dominant pole, and hence $\omega_T$, does not change, so the crossover now lies *above* the new output pole. Solving $\omega_T/\bigl[\omega'_c\sqrt{1+(2\omega'_c/\omega_{p2})^2}\bigr] = 1$ with $\omega_T = \sqrt{2}\,\omega_{p2}$ gives $\omega'_c = \omega_{p2}\sqrt{(\sqrt{33}-1)/8} \approx 0.77\,\omega_{p2}$, so the phase margin drops to $90^\circ - \tan^{-1}(2\times 0.770) \approx 33^\circ$.

### Step 3 — Required change of the dominant pole

Applying the condition of Step 1 to the new pole:

$$\omega'_T = \sqrt{2}\,\omega'_{p2} = \sqrt{2}\,\frac{\omega_{p2}}{2} = \frac{\omega_T}{2}
\quad\Longrightarrow\quad
\omega'_{p1} = \frac{\omega'_T}{\beta A_0} = \frac{\omega_{p1}}{2}.$$

**The dominant pole (and with it both the loop gain-bandwidth product $\omega_T$ and gain crossover $\omega_c$) must be lowered by a factor of 2.** Check:

$$\beta H'(s) = \frac{\beta A_0}{\left(1 + \dfrac{2s}{\omega_{p1}}\right)\left(1 + \dfrac{2s}{\omega_{p2}}\right)} = \beta H(2s),$$

the old loop gain shifted down by an octave, so the phase margin is again exactly 45°, now at $\omega'_c = \omega_{p2}/2$.

### Step 4 — Implementation with Miller compensation

With $\omega_{p1} \approx 1/(R_1\,g_{m2}R_L\,C_C)$ and $A_0 = g_{m1}R_1\,g_{m2}R_L$ ($R_1$, $R_L$ the stage output resistances), the op amp's gain-bandwidth product is $A_0\omega_{p1} = g_{m1}/C_C$, so $\omega_T = \beta g_{m1}/C_C$. Both $\omega_{p1}$ and $\omega_T$ scale as $1/C_C$, so

$$\boxed{C'_C = 2\,C_C}$$

halves them, as required. (If simple shunt dominant-pole compensation at the first-stage output is used instead, doubling that node's capacitance similarly halves $\omega_{p1}$.) Side effects under Miller compensation:
- The output pole $\omega_{p2} \approx g_{m2}/(C_L + C_E + C_EC_L/C_C)$ barely depends on $C_C$ once $C_C \gg C_E$ (a larger $C_C$ even reduces the $C_EC_L/C_C$ term and raises $\omega_{p2}$ very slightly).
- The right-half-plane zero $g_{m2}/C_C$ halves, like the output pole, so its position *relative* to the poles is unchanged (for $C_E \ll C_C, C_L$, the full transfer function scales as $H'(s) \approx H(2s)$).
- With a series nulling resistor $R_z$, the zero lies at $s_z = -1/[C_C(R_z - 1/g_{m2})]$. If $R_z = 1/g_{m2}$ to eliminate the RHP zero, it stays at infinity when $C_C$ doubles; if $R_z > 1/g_{m2}$, the LHP zero frequency $\omega_z = 1/[C_C(R_z - 1/g_{m2})]$ also halves along with $\omega_{p2}$, preserving its relative position to the poles to first order (only a fine retune may be needed when $C_E$ is non-negligible).

### Step 5 — The price, and an alternative

| | before | $C_L$ doubled, no change | $C_L$ and $C_C$ doubled |
|---|---|---|---|
| output pole | $\omega_{p2}$ | $\omega_{p2}/2$ | $\omega_{p2}/2$ |
| dominant pole | $\omega_{p1}$ | $\omega_{p1}$ | $\omega_{p1}/2$ |
| crossover | $\omega_{p2}$ | $0.77\,\omega_{p2}$ | $\omega_{p2}/2$ |
| phase margin | 45° | ≈ 33° | 45° |

- **Speed:** the loop crossover, and thus the closed-loop bandwidth, is halved; settling becomes twice as slow.
- **Slew rate:** about $I_{SS}/C_C$ (and $(I_{D,\text{out}} - I_{SS})/C_L$ if output-stage limited), so it also halves when both $C_C$ and $C_L$ double.
- **Alternative (not a compensation change):** restore $\omega_{p2}$ by doubling the output-stage $g_{m2}$. This keeps the bandwidth but costs power and changes the op amp itself.

### Result

Lower the dominant pole by a factor of 2, which halves the loop gain-bandwidth product and crossover frequency, so that $|\beta H|$ again reaches unity exactly at the new output pole $\omega_{p2}/2$. With Miller compensation ($\omega_{p1} \propto 1/C_C$, $\omega_T = \beta g_{m1}/C_C$) this means **doubling $C_C$**. The new loop gain is the old one scaled down in frequency by 2, so the phase margin is again 45°. The right-half-plane zero (or a nulling-resistor zero) scales along with it. The cost is half the closed-loop bandwidth and half the slew rate.

**Common mistake.** Reducing $C_C$ (raising the dominant pole) "to speed things up". That pushes the crossover even further above the lowered output pole and worsens the phase margin.

**Common mistake.** Leaving the compensation unchanged because "the loop is still stable". It is, but its phase margin has fallen to about 33°, and the requirement is 45°.

**Common mistake.** Saying only "increase $C_C$" without the factor. The 45° condition $\omega_T = \sqrt{2}\,\omega_{p2}$ ties $\omega_T$ linearly to $\omega_{p2}$, so halving $\omega_{p2}$ requires exactly halving $\omega_T$, i.e. doubling $C_C$.
