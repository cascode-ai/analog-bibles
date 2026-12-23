# Detailed solution - G326

First determine the load capacitance $C_L$ required for a 45° phase margin from the two-pole loop-gain model. Then find the maximum current the single-stage telescopic-cascode op amp can deliver into $C_L$ under large-signal differential drive; with a matched 1:1 current-mirror load and MOSFET-gate feedback, the entire tail current $I_{\text{TAIL}}$ charges or discharges $C_L$ in both directions.

### Step 1 — Load capacitance for 45° phase margin

With the output capacitance dominated by $C_L$ and output resistance $R_o$, the output node sets the dominant pole $p_1 \approx -1/(R_o C_L)$, while the low-frequency differential gain is $a_0 = g_{m1} R_o \gg 1$ (since $M_1$–$M_2$ and the 1:1 mirror $M_3$–$M_4$ give a short-circuit transconductance $G_m = g_{m1}$). Under unity-gain feedback ($f = 1$), the two-pole loop gain is
$$
T(s) = a(s) = \frac{a_0}{(1 + s/|p_1|)(1 + s/|p_2|)}.
$$
For $\omega \gg |p_1|$, the dominant pole contributes $-90^\circ$ of phase shift and the loop gain simplifies to
$$
T(j\omega) \approx \frac{a_0 |p_1|}{j\omega(1 + j\omega/|p_2|)} = \frac{g_{m1}/C_L}{j\omega(1 + j\omega/|p_2|)}, \qquad \angle T(j\omega) \approx -90^\circ - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right).
$$
Here $|p_2| = 200\ \mathrm{Mrad/s}$ originates at an internal node and is independent of $C_L$. A 45° phase margin ($\angle T(j\omega_{gc}) = -135^\circ$) requires $\tan^{-1}(\omega_{gc}/|p_2|) = 45^\circ$, so the gain-crossover frequency is $\omega_{gc} = |p_2|$.

- **Standard Bode-asymptote rule**: neglecting the $-3\ \mathrm{dB}$ magnitude rolloff from $p_2$ at $\omega = |p_2|$, set the asymptotic unity-gain frequency $\omega_u \approx g_{m1}/C_L$ equal to $|p_2|$:
$$
C_L = \frac{g_{m1}}{|p_2|} = \frac{0.3\ \mathrm{mA/V}}{2\times 10^8\ \mathrm{rad/s}} = 1.5\ \mathrm{pF}.
$$
(With $C_L = 1.5\ \mathrm{pF}$, the true crossover sits slightly below $|p_2|$ at $\omega_{gc} \approx 157\ \mathrm{Mrad/s}$, yielding an actual phase margin of $51.8^\circ$.)
- **Exact two-pole crossover** (for $a_0 \gg 1$): including the factor $|1 + j\omega_{gc}/|p_2|| = \sqrt{2}$ at $\omega_{gc} = |p_2|$ gives
$$
|T(j|p_2|)| \approx \frac{g_{m1}/C_L}{|p_2|\sqrt{1 + 1^2}} = \frac{g_{m1}}{\sqrt{2}\,C_L |p_2|} = 1 \quad\Rightarrow\quad C_L = \frac{g_{m1}}{\sqrt{2}\,|p_2|} = \frac{1.5\ \mathrm{pF}}{\sqrt{2}} \approx 1.061\ \mathrm{pF}\ (\approx 1.06\ \mathrm{pF}).
$$

### Step 2 — Output current while slewing

A large differential input cuts off one transistor of the input pair and steers all of $I_{\text{TAIL}}$ through the other. Because the unity-gain feedback connection goes to the high-impedance gate of $M_2$ (`in−`), no feedback current is drawn from the output node, and all of the output current charges or discharges $C_L$:

- **$M_1$ off ($V_{\text{in}+} \ll V_{\text{in}-}$)**: $M_2$ carries all of $I_{\text{TAIL}}$, while $M_1$–$M_{1A}$, $M_{3A}$–$M_3$, and the mirrored branch $M_4$–$M_{4A}$ carry zero current. Thus $M_2$–$M_{2A}$ sink $I_{\text{TAIL}}$ from the output node ($I_o = -I_{\text{TAIL}}$).
- **$M_2$ off ($V_{\text{in}+} \gg V_{\text{in}-}$)**: $M_1$–$M_{1A}$ carry all of $I_{\text{TAIL}}$ through $M_{3A}$–$M_3$. The 1:1 mirror $M_3$–$M_4$ copies this current, so $M_4$–$M_{4A}$ source $I_{\text{TAIL}}$ into the output node while $M_2$–$M_{2A}$ draw zero current ($I_o = +I_{\text{TAIL}}$).

The maximum output current is therefore $\pm I_{\text{TAIL}}$ symmetrically for rising and falling slewing (assuming the active devices remain in saturation over the output swing).

### Step 3 — Slew rate

With the standard Bode-asymptote value $C_L = 1.5\ \mathrm{pF}$:
$$
\mathrm{SR} = \left|\frac{dV_o}{dt}\right|_{\max} = \frac{I_{\text{TAIL}}}{C_L} = \frac{0.5\ \mathrm{mA}}{1.5\ \mathrm{pF}} = 3.33\times 10^8\ \mathrm{V/s} \approx 333\ \mathrm{V/\mu s},
$$
identical for rising and falling outputs. Using the unrounded exact-crossover value $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.0607\ \mathrm{pF}$, the slew rate is
$$
\mathrm{SR} = \frac{I_{\text{TAIL}}}{C_L} = \frac{\sqrt{2}\,I_{\text{TAIL}}|p_2|}{g_{m1}} = \frac{0.5\ \mathrm{mA}}{1.0607\ \mathrm{pF}} \approx 471\ \mathrm{V/\mu s}.
$$
