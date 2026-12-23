# Detailed solution - A340

Treat each half of the folded cascode as a transconductor driving a high output resistance at low frequency ($C_L$ open), with all transistors in saturation, body effect neglected ($g_{mb} = 0$), and $g_m r_{ds} \gg 1$: the gain magnitude of one side (from $v_{in}$ to one output) is $G_m R_{out}$, and the differential gain is twice that. The output resistance comes from the cascode formula $R \approx g_m r_{ds} R_S$ applied to the stacks above and below each output; the short-circuit transconductance comes from how the input-pair signal current divides at the folding node.

### Step 1 — Half circuit

For a differential input $v_{in}$, the common source of M1–M2 (drain of tail device M3) is an ac ground by symmetry, so M1 receives $v_{g1} = +v_{in}/2$ and M2 receives $v_{g2} = -v_{in}/2$. The gates of M4–M11 are connected to fixed dc bias voltages ($V_{PB1}, V_{PB2}, V_{NB1}, V_{NB2}$), which act as ac grounds. The left differential half circuit consists of M1 driving the folding node (drains of M1 and M4, source of M6), the p-channel cascode M6, the inverting output node $v_{out}^-$, and the n-channel cascode M8 stacked on the current sink M10; the right half circuit (M2, M5, M7, M9, M11) is identical and produces $v_{out}^+ = -v_{out}^-$.

### Step 2 — Output resistance of one side

Looking up from the left output node into the drain of M6: its source is the folding node, whose resistance to ac ground is $r_{ds4} \parallel r_{ds1} = r_{ds}/2$ (both M4 and M1 have ac-grounded gates and sources). Using the cascode output-resistance relation $R = r_{ds} + (1 + g_m r_{ds})R_S \approx g_m r_{ds} R_S$ for $g_m r_{ds} \gg 1$:

$$
R_{up} = r_{ds6} + (1 + g_{m6} r_{ds6})\frac{r_{ds}}{2} = \frac{1}{2} g_m r_{ds}^2 + \frac{3}{2} r_{ds} \approx \frac{g_m r_{ds}^2}{2} .
$$

Looking down into the drain of M8, whose source sees $r_{ds10} = r_{ds}$:

$$
R_{dn} = r_{ds8} + (1 + g_{m8} r_{ds8}) r_{ds10} = g_m r_{ds}^2 + 2r_{ds} \approx g_m r_{ds}^2 .
$$

The differential half-circuit output resistance (each output to ac ground) is

$$
R_{out} = R_{up} \parallel R_{dn} \approx \frac{(g_m r_{ds}^2/2)(g_m r_{ds}^2)}{3g_m r_{ds}^2/2} = \frac{g_m r_{ds}^2}{3} ,
$$

and between the two outputs, in series through ac ground,

$$
R_{out,d} = 2R_{out} \approx \frac{2}{3} g_m r_{ds}^2 .
$$

### Step 3 — Transconductance of one side

With $v_{g1} = +v_{in}/2$, M1 draws (sinks) a small-signal current $i_1 = g_m v_{in}/2$ from the left folding node. This current can be supplied either through $r_{ds4} \parallel r_{ds1} = r_{ds}/2$ or from the source of M6. With the output short-circuited to ac ground (the condition that defines the short-circuit transconductance $G_m$), the resistance looking into the source of M6 is $1/(g_m + 1/r_{ds}) \approx 1/g_m \ll r_{ds}/2$, so essentially all of $i_1$ is pulled from M6, reducing $I_6$ by $g_m v_{in}/2$. Consequently, the short-circuit signal current flowing into the $-$ output node (M6/M8) is $i_{o-} \approx -g_m v_{in}/2$, and symmetrically the current flowing into the $+$ output node (M7/M9) is $i_{o+} \approx +g_m v_{in}/2$:

$$
i_{o\pm} \approx \pm\frac{g_m}{2} v_{in}, \qquad G_m = \left|\frac{i_{o\pm}}{v_{in}}\right| \approx \frac{g_m}{2} .
$$

### Step 4 — Differential voltage gain

Multiplying the short-circuit output currents by $R_{out}$ gives the two output voltages:

$$
v_{out}^- = i_{o-} R_{out} \approx -\frac{g_m}{2}\,\frac{g_m r_{ds}^2}{3}\,v_{in} = -\frac{(g_m r_{ds})^2}{6} v_{in}, \qquad v_{out}^+ = i_{o+} R_{out} \approx +\frac{(g_m r_{ds})^2}{6} v_{in} ,
$$

so the differential output $v_{out} = v_{out}^+ - v_{out}^-$ yields the positive differential voltage gain

$$
A_{vd} = \frac{v_{out}}{v_{in}} = \frac{v_{out}^+ - v_{out}^-}{v_{in}} \approx \frac{(g_m r_{ds})^2}{3} .
$$

As a check, exact nodal analysis of the half circuit (retaining $1/r_{ds}$ terms, with $G_m = \frac{g_m}{2}\frac{g_m r_{ds}+1}{g_m r_{ds}+3}$ and $R_{out} = \frac{(g_m r_{ds}+2)(g_m r_{ds}+3)}{3g_m r_{ds}+7}\,r_{ds}$) gives

$$
A_{vd} = \frac{g_m r_{ds}(g_m r_{ds}+1)(g_m r_{ds}+2)}{3g_m r_{ds}+7} = \frac{(g_m r_{ds})^2}{3} + \frac{2g_m r_{ds}}{9} + \frac{4}{27} - \dots ,
$$

and $R_{out,d} = \frac{2(g_m r_{ds}+2)(g_m r_{ds}+3)}{3g_m r_{ds}+7}\,r_{ds} = \frac{2}{3} g_m r_{ds}^2 + \frac{16}{9} r_{ds} - \dots$; at $g_m r_{ds} = 100$, these evaluate to $A_{vd} = 0.336\,(g_m r_{ds})^2$ and $R_{out,d} = 0.684\,g_m r_{ds}^2$, confirming the leading-order approximations.

| Quantity | Differential | Per output |
|---|---|---|
| Voltage gain | $(g_m r_{ds})^2/3$ | $\pm(g_m r_{ds})^2/6$ |
| Output resistance | $\tfrac{2}{3} g_m r_{ds}^2$ | $g_m r_{ds}^2/3$ |
