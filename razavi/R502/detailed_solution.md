# Detailed solution - R502

**Approach.** A Miller compensation capacitor works only if it spans an *inverting* gain stage (so that it is multiplied with positive sign and provides negative feedback), if the multiplied capacitance lands on the *highest-impedance* node (so that a small capacitor sets a low dominant pole and splits the other poles), and if its own feedforward path (its right-half-plane zero) does not leave an unstable high-frequency loop. Evaluate each placement ($M_1$, $M_2$, $M_3$) against these three conditions.

### Step 1 — Loop polarity, node impedances, and small-signal parameters

Label the input node (gate of $M_1$, drain of $M_3$) $A$, the drain of $M_1$ (gate of $M_2$) $B$, and the output node $Y$ ($V_{\mathrm{out}}$).

- **Forward path $A \to Y$.** Two inverting common-source stages, NMOS $M_1$ and PMOS $M_2$, give voltage gain $A = +(g_{m1}r_{O1})(g_{m2}r_{O2})$, which is **non-inverting**.
- **Feedback path $Y \to A$.** NMOS $M_3$ draws current $g_{m3}V_Y$ out of $A$ (an inverting transconductance), so the overall loop has three inversions and is **negative feedback** at DC.
- **Node resistances** (with ideal current sources $I_1$–$I_3$): $R_A = r_{O3}$, $R_B = r_{O1}$, $R_Y = r_{O2}$.

The prompt omits process parameters; the qualitative conclusions rely only on the topology and bias ordering ($I_3 \ll I_1, I_2 \implies R_A \gg R_B, R_Y$). For quantitative verification, use the companion $0.5\text{-}\mu\mathrm{m}$ CMOS parameters ($\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$, $\lambda_n = 0.1\ \mathrm{V^{-1}}$, $\lambda_p = 0.2\ \mathrm{V^{-1}}$) in the square-law saturation model $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$, $r_O = 1/(\lambda I_D)$:

$$
\begin{aligned}
g_{m1} &= 5.18\ \mathrm{mS}, & r_{O1} &= 10\ \mathrm{k}\Omega, & g_{m1}r_{O1} &= 51.8 \approx 52,\\
g_{m2} &= 2.77\ \mathrm{mS}, & r_{O2} &= 5\ \mathrm{k}\Omega, & g_{m2}r_{O2} &= 13.9 \approx 14,\\
g_{m3} &= 0.164\ \mathrm{mS}, & r_{O3} &= 1\ \mathrm{M}\Omega, & g_{m3}r_{O3} &= 164 .
\end{aligned}
$$

Using unrounded intermediates, the forward gain is $A = (g_{m1}r_{O1})(g_{m2}r_{O2}) \approx +717$ ($\approx +720$) and the DC loop gain is $T_0 = A\,g_{m3}r_{O3} \approx 1.17\times 10^5$ ($\approx 1.2\times 10^5$). Node $A$, at $1\ \mathrm{M}\Omega$, is by far the highest-impedance node.

For the numerical pole checks below, use the companion gate-capacitance model ($C_{ox} = 3.84\ \mathrm{fF/\mu m^2}$, effective $L = 0.5\ \mu\mathrm{m}$, overlap capacitance $C_{ov,n} = 0.4\ \mathrm{fF/\mu m}$ for NMOS and $C_{ov,p} = 0.3\ \mathrm{fF/\mu m}$ for PMOS, neglecting junction capacitances; $C_{GS} = \tfrac{2}{3}WLC_{ox} + WC_{ov}$, $C_{GD} = WC_{ov}$):

$$C_{GS1} = 84\ \mathrm{fF},\quad C_{GD1} = 20\ \mathrm{fF},\quad C_{GS2} = 79\ \mathrm{fF},\quad C_{GD2} = 15\ \mathrm{fF},\quad C_{GS3} = 8.4\ \mathrm{fF},\quad C_{GD3} = 2.0\ \mathrm{fF},$$

with no external load capacitor ($C_L = 0$; adding $C_L = 0.5\ \mathrm{pF}$ as in the companion exercises leaves every stability conclusion unchanged).

### Step 2 — Why the gate–drain of $M_1$ is the right place

- **Miller multiplication at the highest-impedance node.** $C_C$ spans the inverting gain $-g_{m1}r_{O1} \approx -52$ and appears at $A$ as $(1 + g_{m1}r_{O1})C_C \approx 53\,C_C$ in parallel with $r_{O3} = 1\ \mathrm{M}\Omega$, so well under $1\ \mathrm{pF}$ places the dominant pole in the tens of $\mathrm{krad/s}$.
- **Pole splitting.** At high frequency, $C_C$ shorts the gate and drain of $M_1$ so $M_1$ behaves like a diode ($1/g_{m1} \approx 193\ \Omega$). Node $B$ becomes low-impedance and its pole moves out to high frequency, leaving the output pole at $Y$ to be placed above crossover.
- **Harmless feedforward.** Above the zero $\omega_{z1} = g_{m1}/C_C$, with $M_1$ diode-connected, the leftover two-inversion loop through $M_2$ and $M_3$ has a positive-feedback gain of only

$$g_{m2}r_{O2}\cdot\frac{g_{m3}}{g_{m1}} \approx 13.9\times\frac{0.164}{5.18} \approx 0.44 < 1$$

($0.43$ including $r_{O1}\parallel r_{O3}$), so it cannot oscillate. Equivalently, in the closed-loop nodal characteristic polynomial $\det(\mathbf{G} + s\mathbf{C}) = 0$, $C_C$ adds a positive term $C_C(g_{m1}g_{o2} - g_{m2}g_{m3} + g_{o1}g_{o2} + g_{o2}g_{o3}) > 0$ to the $s^1$ coefficient, stabilizing the loop once $C_C \gtrsim 0.2\ \mathrm{pF}$.

### Step 3 — Capacitor across $M_2$ (from $B$ to $Y$)

**(a) Weak Miller effect at a low-impedance node.** $C_C$ is multiplied by only $1 + g_{m2}r_{O2} \approx 15$ and lands on node $B$, whose resistance $r_{O1} = 10\ \mathrm{k}\Omega$ is $100\times$ lower than at $A$. Achieving the same dominant pole requires a capacitance roughly $\frac{r_{O3}(1+g_{m1}r_{O1})}{r_{O1}(1+g_{m2}r_{O2})} \approx 360\times$ larger than across $M_1$.

**(b) The input-node pole is not split out.** With $C_C$ not connected to $A$, the natural capacitance at $A$ is $C_{A,\mathrm{eff}} \approx C_{GS1} + C_{GD1}(1 + g_{m1}r_{O1}) \approx 1.14\ \mathrm{pF}$, placing an open-loop pole at

$$\omega_A \approx \frac{1}{r_{O3}C_{A,\mathrm{eff}}} \approx 8.8\times 10^5\ \mathrm{rad/s} \approx 9\times 10^5\ \mathrm{rad/s}.$$

For small or moderate $C_C$, this pole stays near $9\times 10^5\ \mathrm{rad/s}$. Even for very large $C_C$ (where $M_2$ becomes diode-connected above $\omega_z$ and drops $M_1$'s gain to $g_{m1}/g_{m2} \approx 1.9$), $r_{O3} = 1\ \mathrm{M}\Omega$ still loads $C_{GS1} + C_{GD1}(1 + g_{m1}/g_{m2}) \approx 140\ \mathrm{fF}$, so the pole shifts only up to $\approx 7.2\times 10^6\ \mathrm{rad/s}$—still orders of magnitude below crossover. The loop therefore retains *two* low-frequency poles ($A$ and $B$).

**(c) A badly placed right-half-plane zero.** Feedforward current through $C_C$ cancels $M_2$'s drain current at the RHP zero $\omega_z = g_{m2}/C_C$. Comparing this with the Miller pole $\omega_B \approx 1/(r_{O1}\,g_{m2}r_{O2}\,C_C)$ gives

$$\frac{\omega_z}{\omega_B} = g_{m2}r_{O1}\cdot g_{m2}r_{O2} \approx 27.7\times 13.9 \approx 384$$

(or $\approx 426$ using the full open-circuit time constant $C_C[r_{O1}(1+g_{m2}r_{O2}) + r_{O2}]$), independent of $C_C$. Even if $C_C$ is made large enough to push $\omega_B$ well below $\omega_A$ in an attempt at single-pole roll-off, the loop gain rolls off by only a factor of $\sim 384$ between $\omega_B$ and $\omega_z$, leaving the asymptotic gain at $\omega_z$ around $T_0/384 \approx 306 \gg 1$—far above unity. (Conversely, if $C_C$ is kept small so $\omega_z$ stays high, $\omega_B$ does not fall below $\omega_A$ and the two low-frequency poles already drive the phase past $-180^\circ$ well before crossover.)

**(d) Above the zero the loop turns into positive feedback.** For $\omega > g_{m2}/C_C$, $C_C$ shorts the gate and drain of $M_2$, which acts as a diode ($\approx 1/g_{m2}$), so $B$ and $Y$ move together. What remains is the loop $Y \to M_3 \to A \to M_1 \to B = Y$ with only **two** inversions ($M_3$ and $M_1$)—**positive feedback** with gain

$$g_{m3}r_{O3}\cdot\frac{g_{m1}}{g_{m2}} \approx 164\times\frac{5.18}{2.77} \approx 306 \gg 1$$

($\approx 276$ including $r_{O1}\parallel r_{O2}$ in parallel with $1/g_{m2}$). Equivalently, in $\det(\mathbf{G} + s\mathbf{C}) = 0$, $C_C$ contributes a *negative* term $C_C(g_{m2}g_{o3} - g_{m1}g_{m3} + g_{o1}g_{o3} + g_{o2}g_{o3}) < 0$ to the $s^1$ coefficient, violating the Routh–Hurwitz criterion. Hence *no* value of $C_C$ stabilizes this placement. A numerical check of the closed-loop eigenvalues confirms RHP poles for every $C_C$ from $1\ \mathrm{pF}$ to $1\ \mu\mathrm{F}$ (for large $C_C$, two real RHP poles appear: one near $g_{m2}/C_C$ and one near $1.8\times 10^9\ \mathrm{rad/s}$ for $C_L = 0$, or $1.6\times 10^9\ \mathrm{rad/s}$ if $C_L = 0.5\ \mathrm{pF}$).

### Step 4 — Capacitor across $M_3$ (from $Y$ to $A$)

Now $C_C$ connects the output $Y$ back to $A$ around the forward path $A \to M_1 \to M_2 \to Y$, which is **non-inverting** with gain $A = (g_{m1}r_{O1})(g_{m2}r_{O2}) \approx +717$ ($\approx +720$).

**(a) Negative Miller capacitance.** Seen from $A$ across the non-inverting forward amplifier, $C_C$ appears as $(1 - A)C_C \approx -716\,C_C$, a **negative** capacitance. Rather than creating a low dominant pole, any $C_C \gtrsim 1.6\ \mathrm{fF}$ overwhelms the $\sim 1.1\ \mathrm{pF}$ physical capacitance at $A$ and drives the net effective capacitance negative, pushing the open-loop forward-path pole at $A$ directly into the right half plane.

**(b) High-frequency positive feedback (RHP zero and diode-shorted $M_3$).** Holding $V_A = 0$, the short-circuit feedback current returned from $Y$ into node $A$ is

$$I_{fb}\big|_{V_A=0} = -g_{m3}V_Y + sC_CV_Y = -(g_{m3} - sC_C)V_Y$$

(in general, $I_{fb} = -g_{m3}V_Y + sC_C(V_Y - V_A)$). When $V_Y$ rises ($dV_Y/dt > 0$), $M_3$ pulls current *out* of $A$ (negative feedback), whereas $C_C$ pushes current *into* $A$ (leading $V_Y$ by $+90^\circ$ at $s = j\omega$ and introducing an RHP zero at $\omega_z = g_{m3}/C_C$). Above node $A$'s pole, the capacitive impedance at $A$ ($\approx 1/[s(C_{A0} + C_C)]$) integrates this current back into a voltage $V_A \approx [C_C/(C_{A0} + C_C)]V_Y$ that is **in phase** with $V_Y$—direct positive feedback around the non-inverting $M_1$–$M_2$ path. Equivalently, for $\omega > g_{m3}/C_C$, $C_C$ shorts $Y$ to $A$ so $M_3$ acts as a diode ($1/g_{m3} \approx 6.1\ \mathrm{k}\Omega$), closing the two-inversion $M_1$–$M_2$ loop in positive feedback with gain

$$(g_{m1}r_{O1})\,g_{m2}\left(r_{O2}\parallel r_{O3}\parallel\frac{1}{g_{m3}}\right) \approx 51.8\times(2.77\ \mathrm{mS})(2.74\ \mathrm{k}\Omega) \approx 393 \gg 1.$$

In $\det(\mathbf{G} + s\mathbf{C}) = 0$, $C_C$ adds a negative term $\approx -C_Cg_{m1}g_{m2}$ to the $s^1$ coefficient. For example, with $C_C = 1\ \mathrm{pF}$, $\omega_z = g_{m3}/C_C \approx 1.64\times 10^8\ \mathrm{rad/s}$, and the closed loop has two real RHP poles (one near $g_{m3}/C_C \approx 1.65\times 10^8\ \mathrm{rad/s}$ and a higher one near $2.2\times 10^{10}\ \mathrm{rad/s}$ for $C_L = 0$, or $1.1\times 10^{10}\ \mathrm{rad/s}$ for $C_L = 0.5\ \mathrm{pF}$): the capacitor destabilizes the amplifier instead of compensating it.

### Result

- **Across $M_1$ (correct):** $C_C$ spans an inverting gain of $\approx -52$ and is Miller-multiplied onto the $1\text{-M}\Omega$ input node, so a small $C_C$ creates the dominant pole and splits the poles; the residual loop through its feedforward path has gain only $\approx 0.44 < 1$.
- **Across $M_2$:** Miller multiplication acts on a $10\text{-k}\Omega$ node with gain only $\approx 14$; the input-node pole is not split out (two low-frequency poles remain); and the RHP zero $g_{m2}/C_C$ tracks $\omega_B$ at a fixed ratio $\approx 384$, so above it $M_2$ behaves as a diode and the remaining $M_3$–$M_1$ loop is positive feedback with gain $\approx 310 \gg 1$. No value of $C_C$ stabilizes the amplifier.
- **Across $M_3$:** $C_C$ bridges the *non-inverting* forward amplifier (gain $\approx +720$), producing negative Miller capacitance $(1 - A)C_C \approx -716\,C_C < 0$ and an RHP zero at $g_{m3}/C_C$ above which capacitive feedback returns an in-phase voltage to $A$ (residual $M_1$–$M_2$ positive-feedback loop gain $\approx 390 \gg 1$). It destabilizes the circuit.

**Common mistake.** Assuming any gate–drain capacitor in the loop is equivalent because "it adds a pole". What matters is which node receives the Miller-multiplied capacitance (it must be the highest-impedance node) and whether the feedforward path leaves a residual loop gain below 1.

**Common mistake.** Treating $M_2$ as a source follower. It is a PMOS common-source stage with an inverting gain of about $14$, which is why the $A \to Y$ forward path is non-inverting.

**Common mistake.** Assuming the forward path from input to output is inverting, and therefore concluding that a capacitor from output to input produces "Miller" negative feedback. With two inverting stages ($M_1$ and $M_2$), a capacitor from $Y$ to $A$ produces positive feedback.
