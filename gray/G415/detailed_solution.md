# Detailed solution - G415

Because the circuit is symmetric and both outputs move identically under a common-mode control (CMC) signal at the gate of $M_5$, we analyze the common-mode (CM) half-circuit with $v_{ic} = 0$ and all transistors biased in saturation. Half of $M_5$ converts $v_{cmc}$ into an incremental drain current drawn downward from diode-connected $M_3$ through common-gate $M_1$; the signal propagates through the PMOS mirror $M_3$–$M_8$ into the output node $V_{o2}$ (and identically via $M_2, M_4, M_6$ into $V_{o1}$). The CMC gain equals this output short-circuit transconductance times the output-node resistance.

### Step 1 — Quiescent currents and small-signal parameters

The tail transistor $M_5$ carries $I_{D5} = 200\ \mu\mathrm{A}$, which splits equally between the two symmetric halves ($100\ \mu\mathrm{A}$ per side). Because $M_3$, $M_4$, $M_6$, and $M_8$ are identical 1:1 mirror devices, every transistor in the CM half-circuit carries $I_D = 100\ \mu\mathrm{A}$ at $|V_{ov}| = 0.2\ \mathrm{V}$ (with $\gamma = 0 \implies g_{mb} = 0$). Using $g_m = 2|I_D|/|V_{ov}|$ and $r_o = |V_A|/|I_D|$, the half-tail device $M_{5h}$ has

$$
g_{m5h} = \frac{g_{m5}}{2} = \frac{1}{2}\cdot\frac{2(200\ \mu\mathrm{A})}{0.2\ \mathrm{V}} = 1\ \mathrm{mA/V}, \qquad
r_{o5h} = 2r_{o5} = 2\cdot\frac{10\ \mathrm{V}}{200\ \mu\mathrm{A}} = 100\ \mathrm{k\Omega}.
$$

All remaining devices in the half-circuit carry $100\ \mu\mathrm{A}$:

$$
g_{m1} = g_{m3} = g_{m8} = 1\ \mathrm{mA/V}, \qquad
r_{o1} = r_{o9} = 100\ \mathrm{k\Omega}, \qquad
r_{o3} = r_{o8} = 200\ \mathrm{k\Omega},
$$

and by symmetry $g_{m2} = g_{m4} = g_{m6} = 1\ \mathrm{mA/V}$, $r_{o2} = r_{o7} = 100\ \mathrm{k\Omega}$, and $r_{o4} = r_{o6} = 200\ \mathrm{k\Omega}$.

### Step 2 — Current path from $v_{cmc}$ to the output

With $v_{ic} = 0$, the gate of $M_1$ is at ac ground, so $M_1$ operates as a common-gate stage loaded by diode-connected $M_3$, whose drain-node resistance is $R_{L1} = (1/g_{m3})\parallel r_{o3} = 1\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega} = 0.995\ \mathrm{k\Omega}$. With $g_{mb1} = 0$, the exact input resistance looking into the source of $M_1$ is

$$
R_{\mathrm{in}1} = \frac{r_{o1} + R_{L1}}{1 + g_{m1}r_{o1}} = \frac{100\ \mathrm{k\Omega} + 0.995\ \mathrm{k\Omega}}{1 + 100} = 1.000\ \mathrm{k\Omega} \approx \frac{1}{g_{m1}}.
$$

The incremental current $g_{m5h}v_{cmc}$ pulled down by $M_{5h}$ splits between $r_{o5h}$ and $R_{\mathrm{in}1}$; the fraction flowing through $M_1$ is

$$
\frac{i_{d1}}{g_{m5h}v_{cmc}} = \frac{r_{o5h}}{r_{o5h} + R_{\mathrm{in}1}} \approx \frac{r_{o5h}}{r_{o5h} + 1/g_{m1}} = \frac{100\ \mathrm{k\Omega}}{101\ \mathrm{k\Omega}} = 0.990.
$$

Because $M_1$ has zero low-frequency gate and body current, all of $i_{d1}$ is drawn from diode-connected $M_3$, lowering $v_{g3} = v_{g8}$ by $i_{d1}/(g_{m3} + 1/r_{o3})$ and causing $M_8$ to source a short-circuit output current

$$
i_{o8,\mathrm{sc}} = -g_{m8}v_{g8} = \frac{g_{m8}}{g_{m3} + 1/r_{o3}}\,i_{d1} = \frac{1\ \mathrm{mA/V}}{1\ \mathrm{mA/V} + 0.005\ \mathrm{mA/V}}\,i_{d1} = 0.995\,i_{d1}
$$

into the $V_{o2}$ node (ideally $1:1$). The identical process occurs on the other side through $M_2$, $M_4$, and $M_6$ into $V_{o1}$.

### Step 3 — Output-node resistance and CMC gain

The gates of $M_7$ and $M_9$ are held at a fixed bias voltage (ac ground), so the output node $V_{o2}$ sees only the drains of $M_8$ and $M_9$ in parallel (and $V_{o1}$ identically sees $r_{o6}\parallel r_{o7}$):

$$
R = r_{o8}\parallel r_{o9} = r_{o6}\parallel r_{o7} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = 66.7\ \mathrm{k\Omega}.
$$

Because raising $v_{cmc}$ increases the mirrored PMOS current pushed into both output nodes, $v_{o1} = v_{o2} = v_{oc}$ rises, so the gain is positive. In the first-order ideal-mirror, large-$r_{o5h}$ approximation:

$$
a_{cmc} = \frac{v_{oc}}{v_{cmc}} \approx +g_{m5h}R = +(1\ \mathrm{mA/V})(66.7\ \mathrm{k\Omega}) = +66.7.
$$

Including the Step 2 current split ($0.9901$) and mirror transfer factor ($0.9950$) with unrounded intermediate values gives the exact small-signal gain:

$$
a_{cmc} = +g_{m5h}\left(\frac{r_{o5h}}{r_{o5h} + R_{\mathrm{in}1}}\right)\left(\frac{g_{m8}}{g_{m3} + 1/r_{o3}}\right)(r_{o8}\parallel r_{o9}) = +65.7 \approx +66.
$$
