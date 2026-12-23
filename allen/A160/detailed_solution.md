# Detailed solution - A160

Model each transistor's noise as an uncorrelated voltage source $\overline{v_{ni}^2}$ in series with its gate, short the output node $v_{\text{out}}$ to ac ground, and find the short-circuit output noise current $i_o$ (defined as positive flowing **out of** $v_{\text{out}}$ into ac ground, i.e., $i_o = i_{sd7} - i_{d2} - i_{d4}$) delivered by each source. Dividing the total mean-square short-circuit output noise current $\overline{i_{to}^2}$ by the square of the differential short-circuit transconductance $G_m = i_o/v_{in}$ gives the equivalent input noise $\overline{v_{eq}^2}$.

### Step 1 — DC bias currents and reference transconductance

All transistors have $W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ and operate in saturation. Neglecting channel-length modulation in the dc bias, the $100\ \mu\mathrm{A}$ reference in diode-connected M9 is copied identically by M8, M6, and M7, and M8's current through diode-connected M10 is copied by M5:

$$
I_{D9} = I_{D8} = I_{D6} = I_{D7} = I_{D10} = I_{D5} = 100\ \mu\mathrm{A}.
$$

The matched input pair M1–M2 splits the tail current equally, so $I_{D1} = I_{D2} = 50\ \mu\mathrm{A}$. By KCL at node A (drains of M1, M3, and M6), $I_{D3} = I_{D6} - I_{D1} = 100\ \mu\mathrm{A} - 50\ \mu\mathrm{A} = 50\ \mu\mathrm{A}$, and the matched mirror gives $I_{D4} = I_{D3} = 50\ \mu\mathrm{A}$ (balancing $I_{D7} = I_{D2} + I_{D4} = 100\ \mu\mathrm{A}$ at the output).

For the small-signal differential input $v_{in} = v_1 - v_2$ ($v_1 = v_{in}/2$, $v_2 = -v_{in}/2$), the common-source node is a virtual ground by symmetry. M1's drain current increases by $g_{m1}v_{in}/2$; because M6 holds the supply current into node A fixed, M3's current—and M4's mirrored current—falls by $g_{m1}v_{in}/2$ ($\Delta i_{d4} = -g_{m1}v_{in}/2$). Meanwhile M2's drain current falls by $g_{m2}v_{in}/2 = g_{m1}v_{in}/2$ ($\Delta i_{d2} = -g_{m1}v_{in}/2$). Both changes push current out into the output short:

$$
i_o = -\Delta i_{d2} - \Delta i_{d4} = \frac{g_{m1}v_{in}}{2} + \frac{g_{m1}v_{in}}{2} = g_{m1}v_{in}, \qquad \overline{v_{eq}^2} = \frac{\overline{i_{to}^2}}{g_{m1}^2}.
$$

In the small-signal model of each saturated transistor, a gate-referred noise voltage $v_{ni}$ is equivalent to a channel noise current source $g_{mi}v_{ni}$ in parallel with its drain–source terminals.

### Step 2 — Input pair M1, M2

With $v_1 = v_2 = 0$ and only $v_{n1}$ active (treating tail transistor M5 as an ideal current source, $g_{ds5} \ll g_{m1}$), KCL at the common-source node gives $g_{m1}(v_{n1} - v_s) + g_{m1}(0 - v_s) = 0$, so $v_s = v_{n1}/2$. Equivalently, $v_{n1}$ in series with M1's gate is indistinguishable from an extra input $v_1$: half of the output current ($g_{m1}v_{n1}/2$) travels via M1 → M3 → M4 and half ($g_{m1}v_{n1}/2$) directly via M2, giving $i_o = +g_{m1}v_{n1}$. By the same argument, $v_{n2}$ gives $i_o = -g_{m2}v_{n2} = -g_{m1}v_{n2}$ (half directly via M2 and half via M1 → M3 → M4). Their uncorrelated contribution to $\overline{i_{to}^2}$ is

$$
\overline{i_{o,12}^2} = g_{m1}^2\overline{v_{n1}^2} + g_{m2}^2\overline{v_{n2}^2} = g_{m1}^2\left(\overline{v_{n1}^2} + \overline{v_{n2}^2}\right).
$$

### Step 3 — Mirror M3, M4 and current sources M6, M7

Neglecting $g_{ds} \ll g_m$, node A has small-signal impedance $1/g_{m3}$ to ground (while inactive branches act as ideal current sources):

**M3.** Placing $v_{n3}$ in series with M3's gate gives $i_{d3} = g_{m3}(v_a + v_{n3})$. Because the total dc-biased current supplied into node A by M6 and M1 is fixed, $i_{d3} = 0$, so $v_a = -v_{n3}$. M4 shares node A as its gate and therefore draws $i_{d4} = g_{m4}v_a = -g_{m3}v_{n3}$, delivering $i_o = -i_{d4} = +g_{m3}v_{n3}$ into the output short.

**M4.** Its noise voltage $v_{n4}$ produces drain current $i_{d4} = g_{m4}v_{n4} = g_{m3}v_{n4}$ directly from the output node, giving $i_o = -i_{d4} = -g_{m3}v_{n4}$.

**M6.** Its gate noise $v_{n6}$ injects a small-signal current $i_{sd6} = -g_{m6}v_{n6}$ into node A. Because the lowest-impedance path at node A is diode-connected M3 ($1/g_{m3}$), this current flows into M3 ($i_{d3} = -g_{m6}v_{n6}$) and is mirrored by M4 ($i_{d4} = -g_{m6}v_{n6}$), giving $i_o = -i_{d4} = +g_{m6}v_{n6}$.

**M7.** Its gate noise $v_{n7}$ directly injects $i_{sd7} = -g_{m7}v_{n7} = -g_{m6}v_{n7}$ into the output short, giving $i_o = -g_{m6}v_{n7}$.

Summing these four uncorrelated contributions to $\overline{i_{to}^2}$ yields

$$
\overline{i_{o,3467}^2} = g_{m3}^2\left(\overline{v_{n3}^2} + \overline{v_{n4}^2}\right) + g_{m6}^2\left(\overline{v_{n6}^2} + \overline{v_{n7}^2}\right).
$$

### Step 4 — Tail transistor M5

A noise current $i_{n5} = g_{m5}v_{n5}$ in M5 divides equally between M1 and M2 because the differential pair is symmetric for a common-mode tail current. The half in M2 raises the current drawn from the output node by $i_{n5}/2$ ($\Delta i_{d2} = +i_{n5}/2$). The half in M1 is drawn from node A, whose supply current from M6 is fixed, so M3's current—and M4's mirrored current—decreases by $i_{n5}/2$ ($\Delta i_{d4} = -i_{n5}/2$). At the output short, $\Delta i_o = -(\Delta i_{d2} + \Delta i_{d4}) = 0$, so M5 does not contribute to first order. (In an exact nodal analysis with finite $g_{ds}$, the M3–M4 mirror current gain at node A drops slightly to $\eta = g_{m3}/(g_{m3} + g_{ds1} + g_{ds3} + g_{ds6}) < 1$, leaving only a tiny residual output current $(1-\eta)i_{n5}/2$ whose power contribution is of order $(g_{ds}/g_m)^2$.)

### Step 5 — Equivalent input noise

Adding all uncorrelated contributions and dividing by $g_{m1}^2$ gives

$$
\overline{v_{eq}^2} = \overline{v_{n1}^2} + \overline{v_{n2}^2} + \left(\frac{g_{m3}}{g_{m1}}\right)^2\left(\overline{v_{n3}^2} + \overline{v_{n4}^2}\right) + \left(\frac{g_{m6}}{g_{m1}}\right)^2\left(\overline{v_{n6}^2} + \overline{v_{n7}^2}\right).
$$

With matched pairs ($\overline{v_{n1}^2} = \overline{v_{n2}^2}$, $\overline{v_{n3}^2} = \overline{v_{n4}^2}$, $\overline{v_{n6}^2} = \overline{v_{n7}^2}$), this simplifies to

$$
\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\left(\frac{g_{m3}}{g_{m1}}\right)^2\overline{v_{n3}^2} + 2\left(\frac{g_{m6}}{g_{m1}}\right)^2\overline{v_{n6}^2}.
$$

For the given equal sizes ($W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m}$) and bias currents from Step 1, M1 and M3 are both n-channel transistors at $50\ \mu\mathrm{A}$, so $g_{m3} = g_{m1}$ (and $\overline{v_{n3}^2} = \overline{v_{n1}^2}$). Using $g_m = \sqrt{2K'(W/L)I_D}$,

$$
\left(\frac{g_{m6}}{g_{m1}}\right)^2 = \frac{K'_P I_{D6}}{K'_N I_{D1}} = \frac{K'_P \cdot 100\ \mu\mathrm{A}}{K'_N \cdot 50\ \mu\mathrm{A}} = \frac{2K'_P}{K'_N}.
$$

Thus $\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\overline{v_{n3}^2} + 2(g_{m6}/g_{m1})^2\overline{v_{n6}^2} = 4\overline{v_{n1}^2} + 2(g_{m6}/g_{m1})^2\overline{v_{n6}^2}$. For illustration, substituting Allen & Holberg's standard CMOS process parameters (Table 3.1-2, not listed in the problem statement: $K'_N = 110\ \mu\mathrm{A/V^2}$, $K'_P = 50\ \mu\mathrm{A/V^2}$) gives

$$
\left(\frac{g_{m6}}{g_{m1}}\right)^2 = \frac{(50\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(50\ \mu\mathrm{A})} = \frac{10}{11} \approx 0.91.
$$

The current sources M6 and M7 therefore contribute nearly as much noise as the input pair: $\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\overline{v_{n3}^2} + 1.82\,\overline{v_{n6}^2} = 4\overline{v_{n1}^2} + 1.82\,\overline{v_{n6}^2}$.
