# Detailed solution - R463

**Approach.** Assume all four transistors $M_1$–$M_4$ are biased in saturation and matched ($M_1 = M_2$, $M_3 = M_4$), and that $V_{in,CM}$ keeps the source–well $pn$ junction off (negligible forward conduction). With the gates at a fixed bias and the sources at $V_{DD}$, the input can change the drain current of $M_1$ only through the **body effect**: the n-well voltage shifts the threshold voltage, so the bulk acts as a weak back gate with $g_{mb} = \eta g_m$. Each half is then a bulk-driven CS stage, and the differential gain magnitude is $g_{mb1}$ times the resistance at each drain.

### Step 1 — How the bulk controls the current (body transconductance)

There is no tail current source: the sources of $M_1$ and $M_2$ sit at $V_{DD}$, an ac ground, so each half works on its own. For a PMOS whose n-well is $V_{BS}$ above its source,

$$|V_{TH}| = |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + V_{BS}} - \sqrt{2|\phi_F|}\right),$$

with $V_{BS} = V_{in,CM} - V_{DD}$ at the operating point. Raising the well voltage increases the reverse bias of the well–source junction and raises $|V_{TH}|$; with $V_{SG}$ fixed the source-to-drain current falls. The threshold change per volt of well voltage is

$$\eta = \frac{\partial|V_{TH}|}{\partial V_{BS}} = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{BS}}} ,$$

and since $\Delta|V_{TH}|$ acts like $-\Delta|V_{TH}|$ in $V_{SG} - |V_{TH}|$, a small-signal well voltage $v_w$ produces the source-to-drain current

$$i_{SD} = -g_m\,\eta\,v_w = -g_{mb}v_w, \qquad g_{mb} = \eta\,g_m .$$

### Step 2 — Small-signal half circuit and its gain

The gate and source of $M_1$ are ac grounds, so only $-g_{mb1}v_{w1}$ flows from ac ground into the drain $D_1$, with $r_{O1}$ from $D_1$ to ground; $M_3$ has fixed gate $V_{b2}$ and grounded source, contributing only $r_{O3}$.

<!-- diagram: diagram-01.cir -->

KCL at $D_1$:

$$
\begin{aligned}
-g_{mb1}v_{w1} &= \frac{v_{d1}}{r_{O1}} + \frac{v_{d1}}{r_{O3}}\\
v_{d1} &= -g_{mb1}(r_{O1}\parallel r_{O3})\,v_{w1} .
\end{aligned}
$$

The right half is identical: $v_{d2} = -g_{mb2}(r_{O2}\parallel r_{O4})\,v_{w2}$, with $g_{mb2} = g_{mb1}$, $r_{O2} = r_{O1}$ and $r_{O4} = r_{O3}$.

### Step 3 — Differential gain

Defining the differential input and output as $v_{in} = v_{w1} - v_{w2}$ and $v_{out} = v_{d1} - v_{d2}$ (note that [Fig. 1] does not mark $+/-$ polarity signs on $V_{in}$ or $V_{out}$):

$$
\begin{aligned}
v_{out} = v_{d1} - v_{d2} &= -g_{mb1}(r_{O1}\parallel r_{O3})\,(v_{w1} - v_{w2}) = -g_{mb1}(r_{O1}\parallel r_{O3})\,v_{in},\\
|A_v| = \left|\frac{v_{out}}{v_{in}}\right| &= g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3}),
\end{aligned}
$$

where substituting the given PMOS parameters ($\gamma = 0.4\ \mathrm{V^{1/2}}$, $2|\phi_F| = 0.8\ \mathrm{V}$) gives

$$\eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}} = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} .$$

Each well drives its own drain inversely: raising a well lowers that side's current, and $M_3$ (or $M_4$) pulls the drain down.

### Step 4 — The value of $\eta$ and what it means

The $p^+$ source at $V_{DD}$ and the $n$-well at $V_{in,CM}$ form a $pn$ junction, which begins to conduct significantly if $V_{in,CM}$ falls more than a few hundred millivolts below $V_{DD}$. Within the supply rails ($0 \le V_{in,CM} \le V_{DD}$), the input CM level must therefore sit at, or only slightly below, $V_{DD}$ (whereas values above $V_{DD}$, if available, reverse-bias the junction and further reduce $\eta$).

- For $V_{in,CM} = V_{DD}$ ($V_{BS} = 0$):
$$\eta = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V}}} = \frac{1}{2\sqrt{5}} \approx 0.224 \ (\approx 0.22).$$
- For $V_{in,CM} = V_{DD} - 0.2\ \mathrm{V}$ ($V_{BS} = -0.2\ \mathrm{V}$, slight forward bias):
$$\eta = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.6\ \mathrm{V}}} \approx 0.258 \ (\approx 0.26).$$

So for $V_{in,CM} \in [V_{DD} - 0.2\ \mathrm{V},\, V_{DD}]$,

$$|A_v| \approx (0.22\text{–}0.26)\,g_{m1}(r_{O1}\parallel r_{O3}),$$

only about one quarter to one fifth of the gain of a gate-driven pair built from the same devices. In exchange, separating the gate bias $V_{b1}$ from the input terminal allows $M_1$ and $M_2$ to remain biased on even when the input sits at (or slightly above) $V_{DD}$, where a gate-driven PMOS pair would cut off. Note, however, that without a tail current source the quiescent drain current still varies with $V_{in,CM}$ through the body effect, so common-mode feedback (adjusting $V_{b1}$ or $V_{b2}$) is needed in practice to stabilize the output CM level.

### Result

$$|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3}), \qquad \eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}},$$

with $V_{BS} = V_{in,CM} - V_{DD}$ the well-to-source voltage (and $A_v = -g_{mb1}(r_{O1}\parallel r_{O3})$ for $v_{in} = v_{w1} - v_{w2}$, $v_{out} = v_{d1} - v_{d2}$). For $V_{in,CM} = V_{DD}$, $\eta = 0.4/(2\sqrt{0.8}) \approx 0.224$ ($\approx 0.22$), so the gain is roughly one fifth of that of a gate-driven pair with the same devices.

**Common mistake.** Writing the gain as $g_{m1}(r_{O1}\parallel r_{O3})$, as if the input drove the gates; the body effect brings in the factor $\eta \approx 0.2$.

**Common mistake.** Assuming a tail current source and a virtual-ground common source node, or treating the bulk as an ac ground. The sources are tied to $V_{DD}$ and the *bulk* is the signal node.

**Common mistake.** Getting $\eta > 1$ or using the wrong sign of $V_{BS}$: $\eta$ is of order $0.2\text{–}0.3$ near $V_{DD}$, and $V_{BS}$ is zero when the input sits at $V_{DD}$. Using only $r_{O1}$ or only $r_{O3}$ for the load is also wrong.
