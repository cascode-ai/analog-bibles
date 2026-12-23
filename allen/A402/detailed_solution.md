# Detailed solution - A402

Compare the two kinds of latch on the points that matter for a comparator's final stage: how strongly each output is driven during regeneration (which sets speed and swing), how much supply voltage the device stack needs, when current flows (which sets power), and secondary implementation trade-offs (clocking, kickback, and offset). First describe how the dynamic latch operates, since its clocking determines most of the differences.

### Step 1 — Operation of the dynamic latch ([Fig. 2])

While $\phi_{\mathrm{Latch}}$ is low ($\overline{\phi_{\mathrm{Latch}}}$ is high), both the bottom NMOS switch M5 (gated by $\phi_{\mathrm{Latch}}$) and the top PMOS switch M6 (gated by $\overline{\phi_{\mathrm{Latch}}}$) are off, so the cross-coupled inverters M1–M3 and M2–M4 have no path to either supply. Meanwhile the NMOS pass transistors M7 and M8 (gated by $\overline{\phi_{\mathrm{Latch}}}$) are on, loading $v_{in}$ and $V_{REF}$ onto the two output nodes ($v_{\mathrm{out}}^-$ and $v_{\mathrm{out}}^+$) to set the initial imbalance.

When $\phi_{\mathrm{Latch}}$ goes high ($\overline{\phi_{\mathrm{Latch}}}$ goes low), M7 and M8 open to isolate the input and reference sources, M5 and M6 turn on to connect the inverters to ground and $V_{DD}$, and the two cross-coupled inverters regenerate the imbalance until one output reaches $V_{DD}$ and the other reaches ground. As long as $\phi_{\mathrm{Latch}}$ stays high, M5 and M6 remain on and M1–M4 form a static CMOS latch that holds its state indefinitely.

### Step 2 — Regeneration strength and output drive

In [Fig. 1], each output node is driven by a single cross-coupled transistor against a fixed current source. Near the balanced operating point ($v_{o1} = v_{o2}$), both cross-coupled transistors operate in saturation ($V_{DS} = V_{GS}$). Writing KCL for a small-signal differential perturbation ($v_{o1} = V_Q + \Delta v/2$, $v_{o2} = V_Q - \Delta v/2$) with total node capacitance $C$ and node output conductance $g_o$ gives

$$
C\frac{d\Delta v}{dt} = (g_m - g_o)\Delta v
\quad\Rightarrow\quad
\tau_L = \frac{C}{g_m - g_o} \approx \frac{C}{g_m}\qquad (g_m \gg g_o).
$$

In large signal each output is Class A: the switching transistor can pull its node strongly in one direction (sinking in the NMOS latch, sourcing in the PMOS latch), whereas the opposite transition is limited to the bias current $I$, so that edge slews at most at $I/C$. Moreover, after latching the conducting transistor still carries $I$, holding its output slightly off the rail by $I r_{\mathrm{on}}$.

In the dynamic latch of [Fig. 2], symmetry places the common-source nodes of M1–M2 and M3–M4 at differential ac ground near balance, so M5 and M6 do not degenerate the differential transconductance. Because both an NMOS and a PMOS transistor are cross-coupled at each output node, their transconductances add in the differential KCL:

$$
C\frac{d\Delta v}{dt} = \big[(g_{mn} + g_{mp}) - (g_{dsn} + g_{dsp})\big]\Delta v
\quad\Rightarrow\quad
\tau_L \approx \frac{C}{g_{mn} + g_{mp}}\qquad (g_{mn} + g_{mp} \gg g_{dsn} + g_{dsp}).
$$

In large signal the drive is push–pull: both rising and falling transitions are actively driven by transistors rather than capped by a fixed current source, giving faster, more symmetric regeneration and full rail-to-rail outputs ($0$ to $V_{DD}$) with zero steady-state dc current.

### Step 3 — Supply voltage

In [Fig. 1], each branch places only one cross-coupled transistor and one current source in series between the supply rails. Near the balanced point ($V_{DS}=V_{GS}$ for the NMOS latch, or $V_{SD}=|V_{GS}|$ for the PMOS latch), only a single threshold voltage plus overdrives must be accommodated:

$$
V_{DD} \gtrsim V_{GSn} + V_{\min,I}\quad\text{(NMOS latch)}
\qquad\text{or}\qquad
V_{DD} \gtrsim |V_{GSp}| + V_{\min,I}\quad\text{(PMOS latch)},
$$

so these latches operate from a lower supply voltage.

In the dynamic latch of [Fig. 2], near the balanced point where regeneration begins ($v_{\mathrm{out}}^+ = v_{\mathrm{out}}^-$), each branch stacks four devices in series between the rails—M6, a PMOS (M3 or M4), an NMOS (M1 or M2), and M5—with $V_{SD3,4} = |V_{GSp}|$ and $V_{DS1,2} = V_{GSn}$, while the rail-driven enable switches M6 and M5 contribute their drain–source drops $V_{SD6}$ and $V_{DS5}$:

$$
V_{DD} \gtrsim V_{SD6} + |V_{GSp}| + V_{GSn} + V_{DS5}.
$$

Because this stack spans both $V_{Tn}$ and $|V_{Tp}|$ plus overdrives and switch drops (and the NMOS pass gates M7–M8 further require $V_{DD}$ above the input level by at least $V_{Tn}$), the dynamic latch requires a higher supply voltage.

### Step 4 — Power

The latches of [Fig. 1] draw their bias currents continuously ($I_1 + I_2$ near balance and one branch current $I$ even in the latched state), resulting in constant static power dissipation.

The dynamic latch of [Fig. 2] draws no static current: in reset M5 and M6 are off, and after the decision each inverter has one transistor off. Supply current flows only during switching and regeneration—one output node charges from its initial sampled voltage $V_0$ to $V_{DD}$ (drawing $C V_{DD}(V_{DD}-V_0) \le C V_{DD}^2$ from $V_{DD}$) while the other node discharges to ground, accompanied by brief crossover (short-circuit) current while both NMOS and PMOS conduct near balance. The total dynamic energy drawn from $V_{DD}$ is therefore on the order of $C V_{DD}^2$ per decision, and average power scales linearly with clock rate.

### Step 5 — Clocking, kickback, and offset

Compared with the simple four-element core of [Fig. 1] (two transistors and two current sources, with a well-defined dc bias current), the dynamic latch requires complementary clocks ($\phi_{\mathrm{Latch}}$, $\overline{\phi_{\mathrm{Latch}}}$) and eight transistors (M1–M8). Because M7 and M8 connect $v_{in}$ and $V_{REF}$ directly to the full-swing regenerating nodes, switching transients and reset reconnection inject substantial kickback onto the input and reference sources. Having more transistors participate in the transition also adds mismatch and input-referred offset sources.

### Step 6 — Summary

| | Current-source latches ([Fig. 1]) | Dynamic latch ([Fig. 2]) |
|---|---|---|
| Advantages | Simple, few devices; works from a low supply (one transistor + one current source per branch); well-defined bias current | Push–pull drive with $\tau_L \approx C/(g_{mn}+g_{mp})$: faster; full rail-to-rail outputs; zero static power (in reset and latched states) |
| Disadvantages | Class-A outputs limited by $I$, asymmetric and slower transitions; continuous dc current | Higher supply needed by the four-device stack ($V_{SD6}+|V_{GSp}|+V_{GSn}+V_{DS5}$); needs complementary clocks and switches; more devices, larger kickback onto $v_{in}$ and $V_{REF}$, and more offset sources |
