# Detailed solution - A349

Break the common-mode feedback loop at the high-impedance gate of M13 (exact at low frequency because the MOSFET gate draws zero current). Apply a small-signal common-mode test voltage $v_c$ to the gate of M13, compute the resulting short-circuit current injected into each output through M14–M19, and multiply by the low-frequency common-mode output resistance $R_{\text{out,cm}}$, which includes the CMFB cascode branches. Throughout, we assume $g_m r_{ds} \gg 1$ for the leading-order approximation and verify against the exact nodal solution.

### Step 1 — Sensing and the CMFB pair

With $v_{o1} = v_{o2} = v_o$ under common-mode excitation and zero low-frequency gate current into M13, the two equal sensing resistors carry zero common-mode current and transfer the output common mode directly to their midpoint:

$$
v_{\text{mid}} = \frac{v_{o1} + v_{o2}}{2} = v_o .
$$

With the loop broken at M13's gate, we apply $v_{g13} = v_c$ while M14's gate sits at AC ground ($V_{CMREF}$). M13–M14 form a p-channel differential pair biased by tail transistor M12 (whose output resistance is $r_{ds12} = r_{ds}$). The drain of M13 goes directly to ground, so its signal current is discarded, whereas the drain of M14 drives the diode-connected NMOS M15 (input impedance $\approx 1/g_m \ll r_{ds}$). For $g_m r_{ds} \gg 1$, M12 approximately fixes the sum of the two drain currents, so the common source node rises by $\approx v_c / 2$: M13's current decreases and M14's current increases by

$$
\Delta i_{14} \approx \frac{g_m v_c}{2} .
$$

Only this half of the pair's differential current is forwarded into the current mirror.

### Step 2 — Current mirroring and injection at the outputs

Because all NMOS devices share the same $g_m$, diode-connected M15 mirrors $\Delta i_{14}$ 1:1 to M16 and M17. Through the NMOS cascodes M18 (feeding $v_{o1}$) and M19 (feeding $v_{o2}$), whose gates are tied to $V_{NB2}$ and whose short-circuit current transfer ratio is $\frac{g_m r_{ds} + 1}{g_m r_{ds} + 2} \approx 1$, the CMFB network sinks an extra small-signal current directly from each output:

$$
i_{\text{inj}} \approx \frac{g_m}{2} v_c \quad (\text{per output}).
$$

### Step 3 — Common-mode output resistance

By symmetry, each output node ($v_{o1}$ and $v_{o2}$) sees three cascode branches in parallel:

- **Upward p-channel cascode** — M6 over the folding node (M7 on the $v_{o2}$ side): with the main inputs at AC ground ($v_{\text{in}} = 0$) and both folding nodes moving together by a common-mode voltage $v_x$, symmetry gives tail voltage $v_{s1,2} = \frac{2 v_x}{2 g_m r_{ds} + 3}$ at M3's drain and common-mode resistance looking into each input-pair drain $R_{d1,\text{cm}} = (2 g_m r_{ds} + 3) r_{ds} \approx 2 g_m r_{ds}^2 \gg r_{ds4}$. Hence the folding node sees $r_{ds4} \parallel R_{d1,\text{cm}} \approx r_{ds}$, and the resistance looking up into M6 is $R_{\text{up}} \approx g_m r_{ds}^2$.
- **Downward n-channel cascode** — M8 over M10 (M9 over M11): $R_{\text{down}} = (g_m r_{ds} + 2) r_{ds} \approx g_m r_{ds}^2$.
- **CMFB cascode branch** — M18 over M16 (M19 over M17): $R_{\text{cmfb}} = (g_m r_{ds} + 2) r_{ds} \approx g_m r_{ds}^2$.

Because $v_{o1} = v_{o2} = v_{\text{mid}}$ and M13's gate draws zero low-frequency current, the sensing resistors carry zero common-mode current and do **not** load $R_{\text{out,cm}}$ regardless of their resistance value (they only load the differential-mode output resistance). Combining the three parallel branches gives

$$
R_{\text{out,cm}} = R_{\text{up}} \parallel R_{\text{down}} \parallel R_{\text{cmfb}} \approx \frac{g_m r_{ds}^2}{3} .
$$

### Step 4 — Loop gain and exact nodal check

Since $i_{\text{inj}}$ is sunk from each output node, a positive $v_c$ pulls both outputs down ($v_o = -i_{\text{inj}} R_{\text{out,cm}}$):

$$
LG = \frac{v_{\text{mid}}}{v_c} = \frac{v_o}{v_c} = -\frac{i_{\text{inj}} R_{\text{out,cm}}}{v_c} \approx -\frac{g_m}{2} \cdot \frac{g_m r_{ds}^2}{3} = -\frac{(g_m r_{ds})^2}{6} .
$$

Solving the exact small-signal nodal equations of the full circuit (with $A = g_m r_{ds}$ and any sensing resistance) confirms

$$
LG = -\frac{A^2 (A + 1)^2 (2 A^2 + 7 A + 7)}{2 (2 A^2 + 6 A + 5)(3 A^2 + 11 A + 11)} = -\frac{A^2}{6} + \frac{7}{36} A - \frac{19}{54} + \mathcal{O}\!\left(A^{-1}\right),
$$

which yields $LG / (g_m r_{ds})^2 = -0.1648 \approx -0.165$ at $g_m r_{ds} = 100$ (approaching $-1/6 \approx -0.1667$ as $g_m r_{ds} \to \infty$).

The negative sign confirms negative feedback. The only high-impedance node in the CMFB loop is the output (the current-mirror node at M15 is a low-impedance diode node $\approx 1/g_m$), so the load capacitors alone compensate the common-mode loop. This gives much better frequency behaviour than a scheme whose CMFB amplifier drives the gates of the bottom current sinks (M10/M11), which places a second high-impedance node inside the loop.
