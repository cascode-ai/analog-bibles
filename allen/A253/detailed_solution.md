# Detailed solution - A253

Trace the two small-signal paths from the gate of M6 to the output of the two-stage op amp in [Fig. 1], derive the transfer function and the location of the zero, examine its effect on magnitude and phase, and then compare the zero location relative to $\mathrm{GB}$ for CMOS and BJT implementations.

### Step 1 — Small-signal two-path model and derivation of the RHP zero

In [Fig. 1], M1–M2 form an NMOS differential input pair with PMOS current-mirror load M3–M4 ($v_{\text{in}} = v_+ - v_-$, where $v_+$ drives the gate of M2 and $v_-$ drives the gate of M1), and PMOS M6 with NMOS current-source load M7 forms the inverting second stage. Let:

- $v_1$ be the small-signal voltage at the first-stage output (gate of M6), with total node resistance $R_1 = r_{ds2} \parallel r_{ds4}$ and node capacitance $C_1$;
- $v_{\text{out}}$ be the small-signal output voltage, with total node resistance $R_2 = r_{ds6} \parallel r_{ds7}$ and node capacitance $C_2$;
- $C_c$ be the Miller compensation capacitor connected between node 1 ($v_1$) and the output ($v_{\text{out}}$).

First short the output to AC ground ($v_{\text{out}} = 0$) to inspect the two parallel currents reaching the output node from $v_1$:

- **Inverting transistor path through PMOS M6**: M6 has its source at $V_{DD}$ (AC ground), so $v_{sg6} = -v_1$. A rise in $v_1$ decreases $v_{SG6}$ and reduces the current that M6 sources into the output node (allowing the current-sink load M7 to pull the output down), injecting a small-signal current $-g_{m6}v_1$ into the output node.
- **Noninverting feedforward path through $C_c$**: $C_c$ couples $v_1$ directly to the shorted output node, injecting current $+sC_c v_1$ into the output node.

The total short-circuit output current is

$$
i_{\text{out,sc}} = (sC_c - g_{m6})\,v_1 = -g_{m6}\!\left(1 - \frac{sC_c}{g_{m6}}\right)v_1.
$$

Writing KCL at the output node with finite output impedance gives the second-stage transfer function

$$
\frac{v_{\text{out}}}{v_1} = \frac{(sC_c - g_{m6})R_2}{1 + sR_2(C_2 + C_c)} = -\frac{g_{m6}R_2\!\left(1 - s/z_1\right)}{1 + sR_2(C_2 + C_c)}, \qquad z_1 = +\frac{g_{m6}}{C_c}.
$$

Including the first stage (for $v_{\text{in}} = v_+ - v_-$, a positive $v_{\text{in}}$ pulls node 1 down with current $-g_{m1}v_{\text{in}}$; note that the mirror capacitance $C_3$ at M3's drain creates only an LHP pole–zero doublet at $p_3 = -g_{m3}/C_3$ and $z_3 = -2g_{m3}/C_3$, not an RHP zero), KCL at node 1 and the output node yields

$$
\frac{v_{\text{out}}(s)}{v_{\text{in}}(s)} = \frac{g_{m1}R_1 g_{m6}R_2\!\left(1 - \dfrac{sC_c}{g_{m6}}\right)}{1 + s\!\left[C_1 R_1 + C_2 R_2 + C_c(R_1 + R_2 + g_{m6}R_1 R_2)\right] + s^2 R_1 R_2(C_1 C_2 + C_1 C_c + C_2 C_c)}.
$$

Physically, why does the zero sit in the **right half-plane** ($s = +\sigma > 0$)? Apply a growing exponential $v_1(t) = V_1 e^{+\sigma t}$: the capacitor feedforward current $+C_c\,\mathrm{d}v_1/\mathrm{d}t = +\sigma C_c v_1$ is positive and opposes the negative inverting current $-g_{m6}v_1$. At $\sigma = +g_{m6}/C_c$, the two currents cancel identically ($i_{\text{out}} = 0$), placing the zero on the positive real axis at $s = z_1 = +g_{m6}/C_c$.

### Step 2 — Effect on magnitude, phase, and stability

Evaluating the zero factor on the imaginary axis ($s = j\omega$) gives

$$
1 - \frac{j\omega}{z_1} = \sqrt{1 + \left(\frac{\omega}{z_1}\right)^2}\,\angle\!\left(-\tan^{-1}\frac{\omega}{z_1}\right).
$$

In sinusoidal steady state, the inverting transistor current $-g_{m6}v_1$ has phase $-180^\circ$ relative to $v_1$, whereas the feedforward capacitor current $+j\omega C_c v_1$ has phase $+90^\circ \equiv -270^\circ$, which **lags** the inverting M6 path by $90^\circ$.

- Below $z_1$ ($\omega \ll z_1$), the transistor path dominates and the second stage inverts normally.
- Above $z_1$ ($\omega \gg z_1$), the capacitor path dominates and feeds the signal around M6, flattening the second-stage gain $v_{\text{out}}/v_1$ to the capacitive divider $C_c/(C_2 + C_c)$.
- For the overall two-stage op amp (two poles $p_1, p_2$ and one zero $z_1$), the factor $1 - j\omega/z_1$ adds $+20\text{ dB/decade}$ to the magnitude slope like an LHP zero—slowing the gain roll-off from $-40$ to $-20\text{ dB/decade}$ when $z_1 > |p_2|$, or temporarily flattening $-20$ to $0\text{ dB/decade}$ between $z_1$ and $|p_2|$ when $z_1 < |p_2|$—which pushes the unity-gain crossover frequency higher. Simultaneously, it contributes extra phase lag of $-\tan^{-1}(\omega/z_1)$ ($-45^\circ$ at $\omega = z_1$, approaching $-90^\circ$ for $\omega \gg z_1$) like an LHP pole. Both the magnitude boost and the phase lag reduce the phase margin.

### Step 3 — Why the RHP zero has a stronger influence in CMOS than in BJT op amps

Under the standard wide-pole-separation approximations ($|p_1| \ll |p_2|$ and $g_{m6}R_1 R_2 C_c \gg C_1 R_1, C_2 R_2, C_c(R_1 + R_2)$), the dominant pole, gain-bandwidth product, output pole, and RHP zero are

$$
|p_1| \approx \frac{1}{g_{m6}R_1 R_2 C_c}, \qquad \mathrm{GB} = A_0 |p_1| \approx \frac{g_{m1}}{C_c}, \qquad |p_2| \approx \frac{g_{m6}C_c}{C_1 C_2 + C_1 C_c + C_2 C_c} \approx \frac{g_{m6}}{C_2}, \qquad z_1 = \frac{g_{m6}}{C_c},
$$

where the last approximation for $|p_2|$ assumes $C_1 \ll C_c, C_2$. Hence the zero's location relative to $\mathrm{GB}$ and $|p_2|$ is

$$
\frac{z_1}{\mathrm{GB}} = \frac{g_{m6}}{g_{m1}}, \qquad \frac{z_1}{|p_2|} \approx \frac{C_2}{C_c}.
$$

In strong inversion, a MOSFET has $g_m = 2I_D/V_{ov} = \sqrt{2\mu C_{ox}(W/L)I_D}$ with $V_{ov}$ typically $0.2\text{--}0.5\text{ V}$ ($g_m/I_D \approx 4\text{--}10\text{ V}^{-1}$), whereas a BJT has $g_m = I_C/V_T$ with $V_T \approx 26\text{ mV}$ at room temperature ($g_m/I_C \approx 38.5\text{ V}^{-1}$)—roughly $5\text{--}10\times$ larger at the same bias current.

Crucially, because $z_1/\mathrm{GB} = g_{m6}/g_{m1}$ is a ratio of two transconductances in the same technology, a uniform reduction in $g_m/I$ alone would cancel if both stages had identical current ratios and no degeneration. The RHP zero lands much closer to $\mathrm{GB}$ in a CMOS op amp than in a similar BJT op amp because of how MOSFET vs. BJT transconductance physics governs the ratio $g_{m6}/g_{m1}$ and circuit biasing:

1. **Linear vs. square-law current scaling and area/parasitic limit**: For a direct BJT counterpart,
   $$
   \left(\frac{z_1}{\mathrm{GB}}\right)_{\text{BJT}} = \frac{I_{C6}/V_T}{I_{C1}/V_T} = \frac{I_{C6}}{I_{C1}},
   $$
   so raising the second-stage current increases $g_{m6}/g_{m1}$ linearly with no transistor-area penalty. For the CMOS topology of [Fig. 1],
   $$
   \left(\frac{z_1}{\mathrm{GB}}\right)_{\text{CMOS}} = \frac{I_{D6}}{I_{D1}}\,\frac{V_{ov1}}{V_{ov6}} = \sqrt{\frac{\mu_p (W/L)_6 I_{D6}}{\mu_n (W/L)_1 I_{D1}}}.
   $$
   At fixed geometry, increasing $I_{D6}/I_{D1}$ raises $g_{m6}/g_{m1}$ only as $\sqrt{I_{D6}/I_{D1}}$, and PMOS M6 suffers from lower mobility ($\mu_p < \mu_n$). Trying to keep $V_{ov6}$ small at high $I_{D6}$ requires a very wide M6 whose large parasitic capacitances ($C_{gs6}$ adding to $C_1$ and $C_{db6}$ adding to $C_2$) pull down $|p_2|$, while the input pair M1–M2 is already sized wide (small $V_{ov1}$) to reduce noise and offset.
2. **Input-stage $G_{m1}$ vs. second-stage $g_{m6}$ at a given $\mathrm{GB}$ and $C_c$**: Because BJT $g_m/I_C$ is very large, designing a BJT op amp for a target $\mathrm{GB} = G_{m1}/C_c$ with a reasonable on-chip $C_c$—while keeping input base bias current $I_B = I_{C1}/\beta$ low and achieving adequate slew rate—requires biasing the input stage at a very small $I_{C1}$ (often $\sim 10\,\mu\text{A}$, and frequently using emitter degeneration or compound input stages to lower effective $G_{m1}$), whereas the second stage runs at a much larger current $I_{C6}$ (hundreds of $\mu\text{A}$) with full $g_{m6} = I_{C6}/V_T$. Thus $z_1/\mathrm{GB} = g_{m6}/G_{m1}$ is typically tens to $\sim 100\times$ (e.g., in a $\mu\text{A}741$-class bipolar op amp with $G_{m1} \approx 0.19\text{ mS}$, $g_{m2} \approx 21\text{ mS}$, and $C_c = 30\text{ pF}$, $\mathrm{GB} \approx 1\text{ MHz}$ while $z_1 \approx 110\text{ MHz} \approx 110\,\mathrm{GB}$, adding only $\approx 0.5^\circ$ of phase lag at $\mathrm{GB}$).
3. **CMOS consequence**: At comparable $C_c$ and second-stage current, the smaller MOSFET $g_{m6}$ directly lowers $z_1 = g_{m6}/C_c$; together with the modest practical ratio $g_{m6}/g_{m1}$ (often $2\text{--}10$, e.g., $g_{m1} = 100\,\mu\text{S}$, $g_{m6} = 400\,\mu\text{S}$, $C_c = 3\text{ pF}$ gives $\mathrm{GB} \approx 5.3\text{ MHz}$ and $z_1 \approx 21\text{ MHz} = 4\,\mathrm{GB}$, contributing $\sim 14^\circ$ of phase lag at $\mathrm{GB}$), the RHP zero falls close to $\mathrm{GB}$ and $|p_2|$ and must be accounted for in the phase margin or eliminated (e.g., with a series nulling resistor $R_z$ or a unidirectional buffer in the compensation path).
