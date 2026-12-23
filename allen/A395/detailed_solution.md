# Detailed solution - A395

Find the balanced bias currents from the current-mirror relations between the diode-connected loads (M3, M4) and the cross-coupled transistors (M6, M7). Then compute the saturation small-signal parameters, break the M6–M7 feedback loop at the gate of M6, and trace a test voltage around both halves of the loop. Finally, check the effect of finite tail-node impedance under a single-point break.

### Step 1 — Balanced bias currents

All transistors are given to be in saturation at the balance point $v_{i1} = v_{i2}$. By symmetry of the differential pair M1–M2 and its loads, the tail current splits equally and the two output voltages are equal:

$$
i_1 = i_2 = \frac{i_5}{2} = 10\ \mu\mathrm{A}, \qquad v_{o1} = v_{o2}.
$$

M6 has its source at $V_{DD}$ and its gate tied to $v_{o1}$ (the gate and drain of diode-connected M3), while its drain is at $v_{o2} = v_{o1}$. Thus $V_{SG6} = V_{SG3}$ and $V_{SD6} = V_{SD3}$, so M6 mirrors M3 with the exact aspect-ratio factor (even with channel-length modulation included):

$$
\frac{i_6}{i_3} = \frac{(W/L)_6}{(W/L)_3} = \frac{10/1}{2/1} = 5 \quad\Rightarrow\quad i_6 = 5i_3.
$$

Likewise, M7 mirrors M4, giving $i_7 = 5i_4$. By symmetry $i_3 = i_4$ and $i_6 = i_7$. Applying KCL at $v_{o1}$ (where M3 and M7 source current into the node and M1 sinks $i_1$):

$$
i_1 = i_3 + i_7 = i_3 + 5i_3 = 6i_3
\quad\Rightarrow\quad
i_3 = i_4 = \frac{10}{6}\ \mu\mathrm{A} = \frac{5}{3}\ \mu\mathrm{A} \approx 1.67\ \mu\mathrm{A},
\qquad
i_6 = i_7 = \frac{50}{6}\ \mu\mathrm{A} = \frac{25}{3}\ \mu\mathrm{A} \approx 8.33\ \mu\mathrm{A}.
$$

### Step 2 — Small-signal parameters

Using the first-order saturation small-signal relations $g_m = \sqrt{2K'(W/L)I_D}$ and $g_{ds} = \lambda I_D$ (with unrounded fractional currents $I_3 = I_4 = 5/3\ \mu\mathrm{A}$, $I_6 = I_7 = 25/3\ \mu\mathrm{A}$, $I_1 = I_2 = 10\ \mu\mathrm{A}$, and $I_5 = 20\ \mu\mathrm{A}$; supply voltages are not given, so the $(1+\lambda V_{DS})$ factor is not applied and body effect is neglected):

| Parameter | Expression | Value |
|---|---|---|
| $g_{m3} = g_{m4}$ | $\sqrt{2(50)(2)(5/3)}\ \mu\mathrm{S}$ | $18.26\ \mu\mathrm{S}$ |
| $g_{m6} = g_{m7}$ | $\sqrt{2(50)(10)(25/3)}\ \mu\mathrm{S}$ | $91.29\ \mu\mathrm{S}$ |
| $g_{m1} = g_{m2}$ | $\sqrt{2(110)(10)(10)}\ \mu\mathrm{S}$ | $148.3\ \mu\mathrm{S}$ |
| $g_{ds3} = g_{ds4}$ | $0.05(5/3)\ \mu\mathrm{S}$ | $0.083\ \mu\mathrm{S}$ |
| $g_{ds6} = g_{ds7}$ | $0.05(25/3)\ \mu\mathrm{S}$ | $0.417\ \mu\mathrm{S}$ |
| $g_{ds1} = g_{ds2}$ | $0.04(10)\ \mu\mathrm{S}$ | $0.400\ \mu\mathrm{S}$ |
| $g_{ds5}$ | $0.04(20)\ \mu\mathrm{S}$ | $0.800\ \mu\mathrm{S}$ |

Notice that $g_{m6}/g_{m3} = g_{m7}/g_{m4} = 5$ exactly, because M6 and M3 share the same $V_{SG}$ (hence the same overdrive voltage) and $g_m = 2I_D/V_{OV}$.

### Step 3 — Break the loop and trace the signal

Hold the inputs at ac ground ($v_{i1} = v_{i2} = 0$), disconnect the gate of M6 from $v_{o1}$, and apply a small-signal test voltage $v_t$ to the gate of M6 (since a MOSFET gate draws zero low-frequency current, opening the loop here introduces no loading error).

1. **First half-stage (M6 driving $v_{o2}$)**: M6 is a common-source PMOS stage with its source at $V_{DD}$ (ac ground). Raising its gate by $+v_t$ lowers $V_{SG6}$ by $v_t$, so M6 changes the drain current it sources into $v_{o2}$ by $-g_{m6}v_t$. Treating the common-source tail node $v_s$ of M1–M2 as an approximate ac ground (refined in Step 4), the total conductance to ac ground at $v_{o2}$ is the diode load M4 in parallel with the output conductances of M4, M6, and M2:

$$
G_2 = g_{m4} + g_{ds4} + g_{ds6} + g_{ds2} = 18.257 + 0.083 + 0.417 + 0.400 = 19.16\ \mu\mathrm{S}.
$$

Therefore the first half-stage is inverting:

$$
v_{o2} = -\frac{g_{m6}}{G_2}v_t = -\frac{91.29\ \mu\mathrm{S}}{19.16\ \mu\mathrm{S}}v_t \approx -4.765\,v_t.
$$

2. **Second half-stage (M7 driving $v_{o1}$)**: M7 has its gate at $v_{o2}$ and drain at $v_{o1}$, where by symmetry the node conductance is $G_1 = g_{m3} + g_{ds3} + g_{ds7} + g_{ds1} = G_2 = 19.16\ \mu\mathrm{S}$. Thus M7 provides a second identical inversion back to $v_{o1}$:

$$
v_{o1} = -\frac{g_{m7}}{G_1}v_{o2} = +\frac{g_{m6}g_{m7}}{G_1G_2}v_t.
$$

### Step 4 — Loop gain, exact tail-node check, and hysteresis condition

The two inversions cancel, so the feedback around M6–M7 is **positive** (using unrounded intermediate values $g_{m6}/G_2 = 4.7651$):

$$
LG = \frac{v_{o1}}{v_t} = \frac{g_{m6}g_{m7}}{G_1G_2} = (-4.765)^2 \approx +22.7.
$$

If all output conductances are neglected ($g_{ds} = 0$), then $G_1 \approx g_{m3}$ and $G_2 \approx g_{m4}$, giving:

$$
LG\big|_{g_{ds}=0} = \frac{g_{m6}g_{m7}}{g_{m3}g_{m4}} = 5^2 = +25.
$$

**Refinement (exact tail-node impedance under a single-point break):** Strictly speaking, the tail node $v_s$ is an exact ac ground only for a purely antisymmetric (differential) signal ($v_{o1} = -v_{o2}$), such as the closed-loop differential mode whose conductance is $G - g_{m6}$. When the loop is broken at M6's gate alone, $|v_{o1}| \neq |v_{o2}|$, so $v_s$ moves slightly. Because $2g_{m1} = 296.6\ \mu\mathrm{S} \gg g_{ds5} = 0.80\ \mu\mathrm{S}$, the sum $i_{d1} + i_{d2} \approx 0$ forces M1–M2 to behave between $v_{o1}$ and $v_{o2}$ like a floating conductance $g_c \approx g_{ds1}/2 = 0.200\ \mu\mathrm{S}$, while each node sees $G_0 = g_{m3} + g_{ds3} + g_{ds6} = 18.76\ \mu\mathrm{S}$ to ac ground. Solving the coupled three-node KCL equations at $v_{o1}$, $v_{o2}$, and $v_s$ gives $v_{o2}/v_t = -4.58$, $v_{o1}/v_{o2} = -4.80$, $v_s/v_t = +0.0234$, and

$$
LG_{\text{exact}} \approx \frac{g_{m6}(g_{m6} - g_{ds1}/2)}{G_0(G_0 + g_{ds1}) + (g_{ds1}/2)g_{m6}} = +22.02.
$$

Both $g_{ds5} = 0$ and $g_{ds5} = 0.80\ \mu\mathrm{S}$ give $+22.02$; the standard grounded-tail approximation ($+22.7$) therefore agrees with the exact single-break return ratio ($+22.0$) to within $3.1\%$.

**Physical interpretation:** Because the positive loop gain is well above $1$, the balanced point is unstable: any small differential imbalance regenerates until one cross-coupled transistor takes over and the stage latches, producing internal hysteresis. Neglecting output conductances, the loop gain drops below $1$ (and hysteresis vanishes) when $(W/L)_6/(W/L)_3 < 1$; with finite $g_{ds}$ retained, regeneration requires $g_{m6} > g_{m3} + g_{ds3} + g_{ds7} + g_{ds1}$ (equivalent to $LG_{\text{exact}} > 1$, which for these parameters requires $(W/L)_6/(W/L)_3 > 1.03$).
