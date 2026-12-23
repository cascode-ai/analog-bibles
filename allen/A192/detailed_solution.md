# Detailed solution - A192

With the output ac-shorted ($R_L = 0$), the only node that moves is the common gate node of M1 and M2 (the drain of diode-connected M1). The input current develops a voltage there across $1/(g_{m1}+g_{ds1})$, and M2 converts it back to a current. We first check the dc bias and small-signal parameters, then compute the low-frequency resistances and gain, and finally write the full small-signal current transfer function to find the pole, feedforward zero, and −3 dB frequency.

### Step 1 — Operating point and small-signal parameters

Both devices are biased by the two 100-µA dc current sources with $W/L = 5$ (the output $R_L = 0$ acts as an ac short for small-signal measurement). Under the square-law model,

$$
V_{OV} = \sqrt{\frac{2 I_D}{K'_N (W/L)}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(5)}} = 0.603\ \mathrm{V},
$$

so diode-connected M1 has $V_{DS1} = V_{GS1} = V_T + V_{OV} = 1.30\ \mathrm{V} > V_{OV}$ (saturated), and M2 is likewise biased in saturation at $I_{D2} = 100\ \mu\mathrm{A}$. The small-signal parameters are

$$
g_{m1} = g_{m2} = \sqrt{2 K'_N (W/L) I_D} = \sqrt{2(110\ \mu\mathrm{A/V^2})(5)(100\ \mu\mathrm{A})} = 331.7\ \mu\mathrm{S},
$$

$$
g_{ds1} = g_{ds2} = \lambda I_D = (0.04\ \mathrm{V^{-1}})(100\ \mu\mathrm{A}) = 4\ \mu\mathrm{S}.
$$

(Unrounded intermediate values $g_m = 331.66\ \mu\mathrm{S}$ and $g_{m1} + g_{ds1} = 335.66\ \mu\mathrm{S}$ are retained in the calculations below.)

### Step 2 — Input resistance and low-frequency current gain

At the common gate node, the ideal 100-µA bias source is an ac open circuit, so $i_{in}$ flows into diode-connected M1, whose small-signal conductance is $g_{m1} + g_{ds1}$:

$$
R_{in} = \frac{1}{g_{m1} + g_{ds1}} = \frac{1}{335.7\ \mu\mathrm{S}} = 2.98\ \mathrm{k\Omega}
$$

(3.02 kΩ if $g_{ds1}$ is neglected). The resulting gate voltage $v_{gs} = i_{in} R_{in}$ drives M2, whose drain is held at ac ground by $R_L = 0$ ($v_{ds2} = 0$, so $g_{ds2} v_{ds2} = 0$). In [Fig. 1], $i_{out}$ is defined flowing into the drain of M2; at low frequency, KCL at M2's drain gives $i_{out} = g_{m2} v_{gs}$:

$$
A_i(0) = \frac{i_{out}}{i_{in}} = \frac{g_{m2}}{g_{m1} + g_{ds1}} = \frac{331.7\ \mu\mathrm{S}}{335.7\ \mu\mathrm{S}} = 0.988,
$$

or exactly 1 if $g_{ds1}$ is neglected, as expected for a 1:1 current mirror.

### Step 3 — Output resistance

Looking into the drain of M2 at low frequency with $i_{in} = 0$ (and $R_L$ removed to measure the mirror output resistance), the ideal 100-µA bias sources are ac open circuits. With no input excitation and no dc feedback from M2's drain to the gate, the gate node is at ac ground ($v_{gs} = 0$, so $g_{m2} v_{gs} = 0$), leaving only $r_{ds2}$:

$$
R_{out} = r_{ds2} = \frac{1}{g_{ds2}} = \frac{1}{4\ \mu\mathrm{S}} = 250\ \mathrm{k\Omega}.
$$

### Step 4 — Frequency response and −3 dB frequency

Identify how each capacitance connects when the output is ac-shorted ($v_{out} = 0$) and the bulks are tied to ground (the sources):

- $C_{gs1}$ and $C_{gs2}$: common gate node to ground, both count.
- $C_{bd1}$: drain of M1 (which is the gate node) to bulk (ground), counts.
- $C_{gd1}$: gate to drain of M1, both ends on the same node, shorted out.
- $C_{gd2}$: gate node to M2's drain, which is at ac ground, so it loads the gate node and also feeds current $s C_{gd2} v_{gs}$ into M2's drain.
- $C_{bd2}$: M2's drain to bulk (ground), shorted out by $R_L = 0$.

The total capacitance at the gate node is

$$
C = C_{gs1} + C_{gs2} + C_{bd1} + C_{gd2} = 20 + 20 + 10 + 5 = 55\ \mathrm{fF}.
$$

Applying KCL at the common gate node and at M2's drain ($v_{out} = 0$) yields

$$
v_{gs}(s) = \frac{i_{in}(s)}{g_{m1} + g_{ds1} + s C}, \qquad i_{out}(s) + s C_{gd2} v_{gs}(s) = g_{m2} v_{gs}(s),
$$

so the exact small-signal current transfer function is

$$
A_i(s) = \frac{i_{out}(s)}{i_{in}(s)} = \frac{g_{m2} - s C_{gd2}}{g_{m1} + g_{ds1} + s C} = A_i(0)\,\frac{1 - s/\omega_z}{1 + s/\omega_p}.
$$

The single pole lies at

$$
\omega_p = \frac{g_{m1} + g_{ds1}}{C} = \frac{335.7\ \mu\mathrm{S}}{55\ \mathrm{fF}} = 6.10\times10^9\ \mathrm{rad/s}, \qquad f_p = \frac{\omega_p}{2\pi} = 971\ \mathrm{MHz}
$$

(960 MHz with $g_{m1}$ alone). The feedforward path through $C_{gd2}$ creates a right-half-plane zero at

$$
\omega_z = \frac{g_{m2}}{C_{gd2}} = \frac{331.7\ \mu\mathrm{S}}{5\ \mathrm{fF}} = 6.63\times10^{10}\ \mathrm{rad/s}, \qquad f_z = \frac{\omega_z}{2\pi} = 10.6\ \mathrm{GHz}.
$$

Since $f_z \approx 10.9\,f_p \gg f_p$, the dominant-pole approximation gives $f_{-3\mathrm{dB}} \approx f_p = 971\ \mathrm{MHz}$. Solving $|A_i(j\omega)| = A_i(0)/\sqrt{2}$ exactly with the zero retained gives

$$
f_{-3\mathrm{dB}} = \frac{f_p}{\sqrt{1 - 2(f_p/f_z)^2}} = 980\ \mathrm{MHz},
$$

less than 1% above $f_p$, confirming that $f_{-3\mathrm{dB}} \approx 971\ \mathrm{MHz}$ (dominant pole) is accurate.
