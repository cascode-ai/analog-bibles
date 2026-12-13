# Detailed solution - R274

**Approach:** Write the small-signal model of the five-transistor amplifier with $R_1$ between the diode node F and the output. KCL at the three internal nodes, plus one observation (with an ideal tail source, the two PMOS currents must cancel), gives an exact closed-form gain. Interpreted, it says that through the mirror $R_1$ loads the output as if it were $R_1/2$ to ground.

### Step 1 — Notation and bias point

Call the drain of $M_1$ (gate/drain of $M_3$) node F and the common source node P. Notation: $g_N = g_{m1} = g_{m2}$, $r_N = r_{O1} = r_{O2}$, $g_P = g_{m3} = g_{m4}$, $r_P = r_{O3} = r_{O4}$, $v_d = v_1 - v_2$.

With zero differential input, the defect-free amplifier has $V_F = V_{out}$ (the mirror devices carry equal currents and have equal $V_{SD}$). That state still satisfies all the equations with $R_1$ present, because $R_1$ then carries no current, so $R_1$ causes no offset and the bias point is unchanged.

### Step 2 — Small-signal model and KCL

The ideal tail source is an open circuit. Branch currents:

$$
\begin{aligned}
i_1 &= g_N(v_1 - v_P) + (v_F - v_P)/r_N && (M_1:\ \text{F} \to \text{P}),\\
i_2 &= g_N(v_2 - v_P) + (v_{out} - v_P)/r_N && (M_2:\ \text{out} \to \text{P}),\\
i_3 &= (g_P + 1/r_P)\,v_F && (M_3 \text{ diode}:\ \text{F} \to \text{ac ground}),\\
i_4 &= g_Pv_F + v_{out}/r_P && (M_4:\ \text{out} \to \text{ac ground}),\\
i_R &= (v_{out} - v_F)/R_1 && (R_1:\ \text{out} \to \text{F}).
\end{aligned}
$$

<!-- diagram: diagram-01.cir -->

KCL (output unloaded):

$$\text{F: } i_1 + i_3 = i_R, \qquad \text{P: } i_1 + i_2 = 0, \qquad \text{out: } i_2 + i_4 + i_R = 0 .$$

### Step 3 — The two PMOS currents cancel: $v_{out}$ in terms of $v_F$

Adding the F and out equations gives $i_1 + i_2 + i_3 + i_4 = 0$, and with P this leaves $i_3 + i_4 = 0$: everything that comes down through $M_3$ and $M_4$ must leave through the fixed tail, and the internal branch $R_1$ cannot change that. So

$$
\begin{aligned}
(g_P + 1/r_P)v_F + g_Pv_F + v_{out}/r_P &= 0\\
v_{out} &= -(1 + 2g_Pr_P)\,v_F \quad\Longrightarrow\quad v_F = -\frac{v_{out}}{1 + 2g_Pr_P}. \tag{1}
\end{aligned}
$$

### Step 4 — The tail node and node F

Node P ($i_1 + i_2 = 0$), with $\alpha \equiv g_N + 1/r_N$:

$$g_N(v_1 + v_2) + \frac{v_F + v_{out}}{r_N} = 2\alpha v_P \quad\Longrightarrow\quad \alpha v_P = \frac{g_N(v_1 + v_2)}{2} + \frac{v_F + v_{out}}{2r_N}. \tag{2}$$

Node F ($i_1 + i_3 = i_R$):

$$g_Nv_1 - \alpha v_P + \frac{v_F}{r_N} + \left(g_P + \frac{1}{r_P}\right)v_F = \frac{v_{out} - v_F}{R_1}.$$

Substituting (2), the input terms combine as $g_Nv_1 - g_N(v_1 + v_2)/2 = g_Nv_d/2$:

$$\frac{g_Nv_d}{2} = -\left(\frac{1}{2r_N} + g_P + \frac{1}{r_P} + \frac{1}{R_1}\right)v_F + \left(\frac{1}{2r_N} + \frac{1}{R_1}\right)v_{out}. \tag{3}$$

Only $v_d$ appears, so the common-mode gain is zero and the result does not depend on how the input is applied.

### Step 5 — Solving for the gain

Substituting (1) into (3), with $g_P + 1/r_P = (1 + g_Pr_P)/r_P$:

$$\frac{g_Nv_d}{2} = v_{out}\left[\frac{\frac{1}{2r_N} + \frac{1}{R_1} + \frac{1 + g_Pr_P}{r_P}}{1 + 2g_Pr_P} + \frac{1}{2r_N} + \frac{1}{R_1}\right].$$

Over the common denominator $1 + 2g_Pr_P$, the terms $\tfrac{1}{2r_N} + \tfrac{1}{R_1}$ appear with total weight $1 + (1 + 2g_Pr_P) = 2(1 + g_Pr_P)$:

$$
\begin{aligned}
\left[\ \cdot\ \right] &= \frac{2(1 + g_Pr_P)\left(\frac{1}{2r_N} + \frac{1}{R_1}\right) + \frac{1 + g_Pr_P}{r_P}}{1 + 2g_Pr_P}
= \frac{(1 + g_Pr_P)\left(\frac{1}{r_N} + \frac{1}{r_P} + \frac{2}{R_1}\right)}{1 + 2g_Pr_P}.
\end{aligned}
$$

Therefore

$$A_v = \frac{v_{out}}{v_d} = \frac{g_N}{2}\cdot\frac{1 + 2g_Pr_P}{(1 + g_Pr_P)\left(\frac{1}{r_N} + \frac{1}{r_P} + \frac{2}{R_1}\right)} = g_{m1}\left(r_{O2}\,\Big\|\,r_{O4}\,\Big\|\,\frac{R_1}{2}\right)\frac{1 + 2g_{m4}r_{O4}}{2(1 + g_{m4}r_{O4})} .$$

The last factor, the usual small correction of the five-transistor amplifier, tends to 1 for $g_{m4}r_{O4} \gg 1$:

$$A_v \approx g_{m1}\left(r_{O2}\,\|\,r_{O4}\,\|\,\frac{R_1}{2}\right).$$

As $R_1 \to \infty$ this returns to the defect-free gain $g_{m1}(r_{O2}\|r_{O4})$ ✓.

### Step 6 — Why $R_1$ looks like $R_1/2$

For $g_{m4}r_{O4}\gg1$ and $1/(2r_{O2})+1/R_1\ll g_{m4}+1/r_{O4}$, little current is diverted at F with the output shorted. Thus $G_m\approx g_{m1}$ and $R_{out}\approx r_{O2}\|r_{O4}\|(R_1/2)$.

- Under these conditions $G_m$ is approximately unchanged ($\approx g_{m1}$): with the output shorted, $R_1$ connects the low-impedance node F ($\approx 1/g_{m3}$) to ground and diverts only a tiny part of the signal current.
- $R_{out}$ drops. A test voltage $v_x$ at the output drives $i \approx v_x/R_1$ through $R_1$ into F, where the diode $M_3$ absorbs it, so $M_3$'s current decreases by $i$. $M_4$ copies that change, so an extra $i$ is effectively drawn from the output. The test source supplies $2i$: $R_1$ behaves like $R_1/2$ from the output to ground, and
$$R_{out} \approx r_{O2}\,\|\,r_{O4}\,\|\,\frac{R_1}{2}.$$

### Step 7 — Numerical example

Let $g_{m1} = 2$ mS, $g_{m4} = 1$ mS, $r_{O2} = r_{O4} = 40\ \mathrm{k}\Omega$, $R_1 = 40\ \mathrm{k}\Omega$.

$$
\begin{aligned}
\text{correction factor} &= \frac{1 + 2(1\ \mathrm{mS})(40\ \mathrm{k}\Omega)}{2\left(1 + (1\ \mathrm{mS})(40\ \mathrm{k}\Omega)\right)} = \frac{81}{82} = 0.988,\\
\text{defect-free: } A_v &= (2\ \mathrm{mS})(40\,\|\,40\ \mathrm{k}\Omega)(0.988) = (2\ \mathrm{mS})(20\ \mathrm{k}\Omega)(0.988) = 39.5,\\
\text{with } R_1: \ A_v &= (2\ \mathrm{mS})(40\,\|\,40\,\|\,20\ \mathrm{k}\Omega)(0.988) = (2\ \mathrm{mS})(10\ \mathrm{k}\Omega)(0.988) = 19.8 .
\end{aligned}
$$

The defect halves the gain in this case. Wrongly using $R_1$ instead of $R_1/2$ would give $(2\ \mathrm{mS})(13.3\ \mathrm{k}\Omega)(0.988) = 26.3$.

### Result

$$|A_v| = g_{m1}\left(r_{O2}\,\Big\|\,r_{O4}\,\Big\|\,\frac{R_1}{2}\right)\cdot\frac{2g_{m4}r_{O4} + 1}{2(g_{m4}r_{O4} + 1)} \approx g_{m1}\left(r_{O2}\,\|\,r_{O4}\,\|\,\frac{R_1}{2}\right).$$

$R_1$ loads the output as if it were $R_1/2$ to ground, because the current it injects into the diode node is copied by the mirror to the output. Under the conditions of Step 6 the transconductance is approximately unchanged, and $R_1$ carries no dc current at the balanced bias point (no offset).

**Common mistake:** Concluding that the gain is unchanged because $V_F = V_{out}$ at the bias point. That only says $R_1$ carries no *dc* current; for signals, $v_F$ is tiny while $v_{out}$ is large, so $R_1$ carries about $v_{out}/R_1$.

**Common mistake:** Using $r_{O2}\|r_{O4}\|R_1$, i.e. missing the factor 1/2. The current $R_1$ draws from the output is absorbed by the diode $M_3$ and then mirrored by $M_4$, so the output loses twice that current.

**Common mistake:** Placing $R_1$ between F and the tail node, or treating it as a load from the output to $V_{DD}$. It connects the diode node to the output, and its effect works through the mirror.
