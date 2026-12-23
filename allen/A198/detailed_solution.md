# Detailed solution - A198

Assume all transistors M1–M5 operate in saturation and neglect body effect as stated. The input node is the drain of M1 and also the input of the CMOS inverter M3–M4, whose output (level-shifted by the dc battery $V_{DC}$) drives the gate of M2. A rise in $v_{in}$ makes the inverter pull M2's gate down, which steers tail current from M1 to M2; M1 therefore injects less drain current into the input node, so the input source must supply a larger current $i_{in} = -i_{D1}$ into the node: shunt negative feedback that lowers $R_{in}$. With $r_{ds5}$ ignored ($g_{ds5} = 0$), M5 supplies a constant tail current (zero ac current). Below we write the inverter gain, KCL at the common source node S, KCL at the input node, and finally reduce to identical M1 and M2.

### Step 1 — Inverter gain

In the CMOS inverter M3–M4, M3 (p-channel, source at $V_{DD}$) and M4 (n-channel, source at ground) share the input voltage $v_{in}$ at their gates and the output node C at their drains. Because M2's gate draws zero low-frequency current, KCL at node C gives

$$
i_{SD3} = i_{DS4} \implies -g_{m3}v_{in} - g_{ds3}v_C = g_{m4}v_{in} + g_{ds4}v_C,
$$

so

$$
v_C = -A\,v_{in},\qquad A = \frac{g_{m3}+g_{m4}}{g_{ds3}+g_{ds4}} = (g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4}).
$$

The dc battery $V_{DC}$ is a small-signal short circuit, so M2's gate voltage is $v_{G2} = v_C = -A\,v_{in}$.

### Step 2 — Common source node S

Define $i_{D1}$ and $i_{D2}$ as the small-signal source-to-drain currents of the p-channel pair M1 and M2 (leaving the common source node S). With M1's gate at ac ground ($V_{b1}$ fixed), M1's drain at $v_{in}$, M2's gate at $v_C$, and M2's drain grounded:

$$
i_{D1} = g_{m1}v_S + g_{ds1}(v_S - v_{in}),\qquad i_{D2} = g_{m2}(v_S - v_C) + g_{ds2}v_S.
$$

Because M5's gate ($V_{b2}$) and source ($V_{DD}$) are both ac ground and $r_{ds5}$ is ignored ($g_{ds5} = 0$), M5 contributes zero small-signal current at node S. KCL at node S is therefore $i_{D1} + i_{D2} = 0$:

$$
(g_{m1}+g_{m2}+g_{ds1}+g_{ds2})v_S = g_{ds1}v_{in} + g_{m2}v_C = (g_{ds1} - g_{m2}A)v_{in},
$$

which yields

$$
v_S = v_{in}\,\frac{g_{ds1}-g_{m2}A}{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}}.
$$

### Step 3 — Input current and general $R_{in}$

M1 injects $i_{D1}$ into the input node while the inverter gates draw zero current, so KCL at the input node requires the test voltage source $v_{in}$ to supply $i_{in} = -i_{D1}$:

$$
i_{in} = g_{ds1}v_{in} - (g_{m1}+g_{ds1})v_S.
$$

Substituting $v_S$ from Step 2:

$$
i_{in} = v_{in}\left[g_{ds1} - \frac{(g_{m1}+g_{ds1})(g_{ds1}-g_{m2}A)}{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}}\right]
= v_{in}\,\frac{g_{ds1}(g_{m2}+g_{ds2})+g_{m2}A(g_{m1}+g_{ds1})}{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}},
$$

giving the general small-signal input resistance

$$
R_{in} = \frac{v_{in}}{i_{in}} = \frac{g_{m1}+g_{m2}+g_{ds1}+g_{ds2}}{g_{ds1}(g_{m2}+g_{ds2})+g_{m2}A(g_{m1}+g_{ds1})}.
$$

### Step 4 — Identical M1 and M2 and feedback verification

Because M1 and M2 are identical transistors carrying equal dc currents, $g_{m1} = g_{m2} = g_m$ and $r_{ds1} = r_{ds2} = r_{ds}$ ($g_{ds1} = g_{ds2} = g_{ds} = 1/r_{ds}$). The numerator becomes $2(g_m+g_{ds})$ and the denominator becomes $(g_{ds}+g_mA)(g_m+g_{ds})$, so the common factor $g_m+g_{ds}$ cancels identically:

$$
R_{in} = \frac{2}{g_{ds}+g_mA}
= \frac{2r_{ds}}{1+g_mr_{ds}A}
= \frac{2r_{ds}}{1+g_mr_{ds}(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})}.
$$

In the high-loop-gain limit ($g_mr_{ds}A \gg 1$), this simplifies to

$$
R_{in} \approx \frac{2}{g_m(g_{m3}+g_{m4})(r_{ds3}\parallel r_{ds4})}.
$$

As a feedback sanity check (Blackman's theorem):
- **Open-loop input resistance ($A = 0$, M2's gate at ac ground):** M1 is degenerated at its source by M2's source resistance $R_S = 1/(g_m+g_{ds})$, so $R_{in,\text{ol}} = r_{ds} + (1+g_mr_{ds})R_S = 2r_{ds}$.
- **Return ratios (loop broken at M2's gate):** with the input shorted ($v_{in} = 0$), $v_C = 0$ so $T_{\text{sc}} = 0$. With the input open ($i_{in} = 0$), $i_{D1} = i_{D2} = 0$, so a test voltage $v_t$ at M2's gate produces $v_S = \frac{g_m}{g_m+g_{ds}}v_t$, $v_{in} = \frac{g_m+g_{ds}}{g_{ds}}v_S = g_mr_{ds}v_t$, and $v_C = -Av_{in} = -g_mr_{ds}Av_t$, giving the exact open-circuit loop gain $T_{\text{oc}} = g_mr_{ds}A$.

Hence $R_{in} = R_{in,\text{ol}}\dfrac{1+T_{\text{sc}}}{1+T_{\text{oc}}} = \dfrac{2r_{ds}}{1+g_mr_{ds}A}$, confirming the exact nodal derivation: shunt negative feedback divides $2r_{ds}$ down to a very small resistance $\approx 2/(g_mA)$.
