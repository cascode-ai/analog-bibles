# Detailed solution - R322

**Approach:** With $R_G$ in series with the gate, the gate becomes an independent node tied to ac ground through $R_G$ and to the drain through $C_{GD}$, so it moves with the output. Write KCL at the source, gate and drain, express the gate voltage and degenerated channel current, and solve at the drain for a second-order transfer function with one zero. Verify against the $R_G = 0$ limit and the zero-value time-constant dominant-pole estimate.

### Step 1 — Small-signal model

<!-- diagram: diagram-01.cir -->

Call the source, gate and drain (output) of $M_1$ S, G and D. $R_S$ runs from the input $V_{in}$ to S, $R_D$ from D to ac ground ($V_{DD}$), and $R_G$ from G to ac ground ($V_b$); $C_{GD}$ connects G and D, $C_{DB}$ connects D to the grounded bulk; and the channel current $g_m(V_G - V_S)$ flows from D to S ($\lambda = \gamma = 0$). Because $C_{GS}$ is omitted here, node S is purely resistive.

### Step 2 — The three KCL equations

Summing the currents arriving at each node:

$$\frac{V_{in} - V_S}{R_S} + g_m(V_G - V_S) = 0 , \qquad (1)$$

$$-\frac{V_G}{R_G} + (V_{out} - V_G)C_{GD}s = 0 , \qquad (2)$$

$$-\frac{V_{out}}{R_D} - V_{out}C_{DB}s + (V_G - V_{out})C_{GD}s - g_m(V_G - V_S) = 0 . \qquad (3)$$

### Step 3 — Gate voltage from node G

From (2):

$$
\begin{aligned}
V_G\left(\frac{1}{R_G} + C_{GD}s\right) &= C_{GD}s\,V_{out}\\
V_G &= \frac{R_GC_{GD}s}{1 + R_GC_{GD}s}\,V_{out},
\end{aligned}
$$

which acts as a high-pass RC divider from the output back to the gate.

### Step 4 — Channel current from node S

Multiplying (1) by $R_S$:

$$
\begin{aligned}
V_{in} - V_S + g_mR_S(V_G - V_S) &= 0\\
V_S(1 + g_mR_S) &= V_{in} + g_mR_SV_G ,
\end{aligned}
$$

$$V_G - V_S = \frac{V_G(1 + g_mR_S) - V_{in} - g_mR_SV_G}{1 + g_mR_S} = \frac{V_G - V_{in}}{1 + g_mR_S},$$

so the channel current is

$$g_m(V_G - V_S) = G_m'(V_G - V_{in}), \qquad G_m' \equiv \frac{g_m}{1 + g_mR_S} .$$

Source resistance $R_S$ degenerates $M_1$, so both $V_{in}$ and $V_G$ control the drain current through the effective transconductance $G_m'$.

### Step 5 — Solve node D

Inserting the channel current into (3) and collecting the $V_{out}$ terms:

$$V_{out}\left[\frac{1}{R_D} + (C_{DB} + C_{GD})s\right] = V_G\left(C_{GD}s - G_m'\right) + G_m'V_{in}.$$

Substitute $V_G$ from Step 3 and multiply both sides by $(1 + R_GC_{GD}s)$:

$$V_{out}\left\{\left[\frac{1}{R_D} + (C_{DB} + C_{GD})s\right](1 + R_GC_{GD}s) - R_GC_{GD}s\left(C_{GD}s - G_m'\right)\right\} = G_m'(1 + R_GC_{GD}s)V_{in}.$$

Expanding the curly bracket, the $R_GC_{GD}^2s^2$ terms cancel:

$$
\begin{aligned}
\{\cdots\} &= \frac{1}{R_D} + \frac{R_GC_{GD}}{R_D}s + (C_{DB} + C_{GD})s + R_GC_{GD}(C_{DB} + C_{GD})s^2 - R_GC_{GD}^2s^2 + G_m'R_GC_{GD}s\\
&= \frac{1}{R_D}\left\{1 + \left[R_DC_{DB} + (R_D + R_G + G_m'R_GR_D)C_{GD}\right]s + R_DR_GC_{GD}C_{DB}s^2\right\}.
\end{aligned}
$$

Hence

$$\frac{V_{out}}{V_{in}} = \frac{G_m'R_D\,(1 + R_GC_{GD}s)}{1 + \left[R_DC_{DB} + (R_D + R_G + G_m'R_GR_D)C_{GD}\right]s + R_DR_GC_{GD}C_{DB}s^2}.$$

### Step 6 — Final form

Multiply numerator and denominator by $(1 + g_mR_S)$, using $G_m'(1 + g_mR_S) = g_m$ and

$$(1 + g_mR_S)(R_D + R_G) + g_mR_GR_D = R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S) .$$

This gives

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D(1 + R_GC_{GD}s)}{(1 + g_mR_S) + b_1s + (1 + g_mR_S)R_DR_GC_{GD}C_{DB}s^2},$$

$$b_1 = (1 + g_mR_S)R_DC_{DB} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD}.$$

### Step 7 — Checks and interpretation

- DC gain ($s = 0$): $g_mR_D/(1 + g_mR_S)$, the standard common-gate gain with source resistance $R_S$.
- Limit $R_G = 0$: the zero moves to infinity and the denominator simplifies to $(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]$, giving $\dfrac{V_{out}}{V_{in}} = \dfrac{g_mR_D}{(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]}$, a single output pole where ac-grounded $C_{GD}$ parallels $C_{DB}$.
- Zero: $s_z = -1/(R_GC_{GD})$, located in the left half-plane; at this complex frequency the output-to-ground admittance through the $C_{GD}$–$R_G$ feedback path diverges (its effective impedance vanishes while the short-circuit input drive $G_m'V_{in}$ stays finite), clamping $V_{out}$ to zero.
- Dominant pole: for widely separated poles, $\omega_{p1} \approx (1 + g_mR_S)/b_1$, i.e.

$$\omega_{p1} \approx \frac{1}{R_DC_{DB} + \left[R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G\right]C_{GD}} .$$

With $V_{in}=0$, the low-frequency gate-to-drain gain is $-g_mR_D/(1+g_mR_S)$, giving the Miller factor $1+g_mR_D/(1+g_mR_S)$ on $R_GC_{GD}$. Increasing $R_G$ lowers both the estimated dominant pole frequency and the zero frequency $1/(R_GC_{GD})$. Use $\omega_{p1}$ for the half-power bandwidth only when both the second pole and the zero lie far above it. A nearby zero increases the numerator magnitude and offsets some attenuation, so the bandwidth need not decrease. In that case, use the full response $H=V_{out}/V_{in}$ and solve $|H(j\omega)|^2=|H(0)|^2/2$.

### Result

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D(1 + R_GC_{GD}s)}{(1 + g_mR_S) + b_1s + (1 + g_mR_S)R_DR_GC_{GD}C_{DB}s^2},$$

$$b_1 = (1 + g_mR_S)R_DC_{DB} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD}.$$

- DC gain $g_mR_D/(1 + g_mR_S)$; two poles; one left-half-plane zero at $s = -1/(R_GC_{GD})$ created by $R_G$.
- Limit $R_G = 0$: $g_mR_D/\{(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]\}$.

**Common mistake:** Treating the gate as an ac ground so that $R_G$ has no effect. Through $R_G$, $C_{GD}$ couples the output swing back to the gate and modulates the channel current, making the system second order and lowering the dominant pole.

**Common mistake:** Placing the zero in the right half-plane. The zero arises at $s = -1/(R_GC_{GD}) < 0$ in the left half-plane.

**Common mistake:** Writing the dc gain as $g_mR_D$ instead of $g_mR_D/(1 + g_mR_S)$.
