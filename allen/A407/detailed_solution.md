# Detailed solution - A407

This preamplifier is a differential pair with diode-connected loads, where current sources M5–M6 supply most of the input devices' bias current so the diode loads carry little current and present a higher small-signal resistance. First find the DC branch currents and verify saturation, then apply the differential half-circuit: the gain is $g_{m1}$ divided by the output-node conductance, and the dominant pole is that conductance divided by the total capacitance at one output node, with the floating $C_L$ counted as $2C_L$.

### Step 1 — Branch currents and operating region

All devices operate in saturation under balanced bias. Since $V_T$ and the input common-mode level are unspecified, first-order DC analysis neglects channel-length modulation in the mirror ratio: M7 and M8 carry $20\ \mu\mathrm{A}$ each, and matched devices M5 and M6 (same $W/L = 2/1$ and $V_{SG}$) mirror $20\ \mu\mathrm{A}$ into the drains of M1 and M2. Each input device carries half the $50\ \mu\mathrm{A}$ tail current, $I_{D1} = I_{D2} = 25\ \mu\mathrm{A}$, so by KCL at each output node the diode load carries only

$$
I_{D3} = I_{D4} = 25 - 20 = 5\ \mu\mathrm{A}.
$$

As a saturation check for M5–M6, $V_{OV3} = \sqrt{2I_{D3}/[K'_P(W/L)_3]} = 0.316\ \mathrm{V}$ and $V_{OV5} = \sqrt{2I_{D5}/[K'_P(W/L)_5]} = 0.632\ \mathrm{V}$; since $V_{SD5} = V_{SG3} = |V_{TP}| + 0.316\ \mathrm{V}$, M5 and M6 remain safely in saturation for any $|V_{TP}| > 0.32\ \mathrm{V}$ (typical $|V_{TP}| \approx 0.7\ \mathrm{V}$).

### Step 2 — Small-signal parameters

With $g_m = \sqrt{2K'(W/L)I_D}$ and $g_{ds} = \lambda I_D$:

| Parameter | Expression | Value |
|---|---|---|
| $g_{m1}$ | $\sqrt{2(110)(10)(25)}\ \mu\mathrm{S}$ | $234.52\ \mu\mathrm{S}$ |
| $g_{m3}$ | $\sqrt{2(50)(2)(5)}\ \mu\mathrm{S}$ | $31.62\ \mu\mathrm{S}$ |
| $g_{ds1}$ | $0.04(25)\ \mu\mathrm{S}$ | $1.00\ \mu\mathrm{S}$ |
| $g_{ds3}$ | $0.05(5)\ \mu\mathrm{S}$ | $0.25\ \mu\mathrm{S}$ |
| $g_{ds5}$ | $0.05(20)\ \mu\mathrm{S}$ | $1.00\ \mu\mathrm{S}$ |

### Step 3 — Differential gain

For a differential input $v_{in}$, symmetry places the tail node at ac ground, so M1 sees $v_{gs1} = +v_{in}/2$ (and M2 sees $-v_{in}/2$). The small-signal conductance to ac ground at each output node is the diode-connected M3 ($g_{m3}+g_{ds3}$) in parallel with the output conductances of M1 and M5:

$$
G = g_{m3} + g_{ds1} + g_{ds3} + g_{ds5} = 31.62 + 1.00 + 0.25 + 1.00 = 33.87\ \mu\mathrm{S} \approx 33.9\ \mu\mathrm{S}.
$$

In the left half-circuit, $v_{d1} = -(g_{m1}/G)(v_{in}/2)$, and by symmetry $v_{d2} = +(g_{m1}/G)(v_{in}/2)$. With the Fig. 1 output polarity $v_{out} = v_{d2} - v_{d1}$, the differential gain is positive:

$$
\frac{v_{out}}{v_{in}} = \frac{g_{m1}}{G} = \frac{234.52\ \mu\mathrm{S}}{33.87\ \mu\mathrm{S}} = 6.92\ \mathrm{V/V}.
$$

Neglecting the output conductances gives $g_{m1}/g_{m3} = 7.42\ \mathrm{V/V}$. Without M5–M6, the same devices would give only $\sqrt{(110\cdot10)/(50\cdot2)} = 3.32\ \mathrm{V/V}$: diverting current away from the diodes lowers $g_{m3}$ while keeping $g_{m1}$ unchanged, so a compact input pair still achieves useful gain.

### Step 4 — Capacitance at each output node

Because $C_L$ bridges the differential outputs ($v_{d1} = -v_{out}/2$, $v_{d2} = +v_{out}/2$), its midpoint is a virtual ac ground and it loads each half-circuit as $2C_L$. With zero-bias junctions on a $W\times5\ \mu\mathrm{m}$ drain diffusion (area $W\times5\ \mu\mathrm{m}$, full perimeter $2W+10\ \mu\mathrm{m}$):

| Component | Expression | Value |
|---|---|---|
| $2C_L$ | $2(1\ \mathrm{pF})$ | $2000\ \mathrm{fF}$ |
| $C_{bd1}$ | $(770\ \mu\mathrm{F/m^2})(50\ \mu\mathrm{m}^2)+(380\ \mathrm{pF/m})(30\ \mu\mathrm{m})$ | $38.5 + 11.4 = 49.9\ \mathrm{fF}$ |
| $C_{gd1}$ | $C_{GDO}W_1 = (220\ \mathrm{pF/m})(10\ \mu\mathrm{m})$ | $2.20\ \mathrm{fF}$ |
| $C_{bd3}$, $C_{bd5}$ | $(560\ \mu\mathrm{F/m^2})(10\ \mu\mathrm{m}^2)+(350\ \mathrm{pF/m})(14\ \mu\mathrm{m})$ each | $2 \times (5.6 + 4.9) = 21.0\ \mathrm{fF}$ |
| $C_{gs3}$ | $\frac{2}{3}C_{ox}W_3L_3+C_{GSO}W_3 = 3.29 + 0.44\ \mathrm{fF}$ | $3.73\ \mathrm{fF}$ |
| $C_{gd5}$ | $C_{GDO}W_5 = (220\ \mathrm{pF/m})(2\ \mu\mathrm{m})$ | $0.44\ \mathrm{fF}$ |
| Total $C$ | | $2077\ \mathrm{fF} \approx 2.08\ \mathrm{pF}$ |

Key capacitance notes:
- Excluding the gate-facing channel edge from the field-oxide sidewall perimeter ($P_D = W + 10\ \mu\mathrm{m}$) gives $C_{bd1} = 38.5 + 7.6 = 46.1\ \mathrm{fF}$ and $C_{bd3} = C_{bd5} = 5.6 + 4.2 = 9.8\ \mathrm{fF}$, for $C = 2072\ \mathrm{fF} \approx 2.07\ \mathrm{pF}$. Omitting sidewalls entirely gives $C = 2056\ \mathrm{fF} \approx 2.06\ \mathrm{pF}$.
- Under an ideal voltage source $v_{in}$, KCL at the output node gives $(G + sC)v_{d1} = -(g_{m1} - sC_{gd1})v_{g1}$, so $C_{gd1}$ adds directly (without Miller multiplication at the output node) and introduces only a far-off right-half-plane zero at $g_{m1}/(2\pi C_{gd1}) \approx 17\ \mathrm{GHz}$.
- $C_{gd3}$ is shorted by the diode connection of M3. The gate of M5 sits on the low-impedance diode node M7 ($1/(g_{m7}+g_{ds7}) \approx 15.6\ \mathrm{k}\Omega$), an approximate ac ground, so $C_{gd5} = 0.44\ \mathrm{fF}$ loads the output directly to first order. Including exact two-node mirror coupling via $C_{gd5}$ multiplies its effective capacitance by $1 + g_{m5}/(g_{m7}+g_{ds7}) \approx 2$ (to $0.87\ \mathrm{fF}$, with a near pole–zero doublet at $\approx 556\ \mathrm{MHz}$), shifting $f_{-3\,\mathrm{dB}}$ by only $0.02\%$.

### Step 5 — Bandwidth

Using unrounded intermediate values ($G = 33.87\ \mu\mathrm{S}$, $C = 2.077\ \mathrm{pF}$):

$$
f_{-3\,\mathrm{dB}} = \frac{G}{2\pi C} = \frac{33.87\ \mu\mathrm{S}}{2\pi(2.077\ \mathrm{pF})} = 2.60\ \mathrm{MHz}.
$$

With three-sided sidewalls ($C = 2.072\ \mathrm{pF}$) or exact two-node M5–M7 coupling ($2.595\ \mathrm{MHz}$), the bandwidth remains $2.60\ \mathrm{MHz}$. Without sidewalls ($C = 2.056\ \mathrm{pF}$) it is $2.62\ \mathrm{MHz}$, and with $G \approx g_{m3} = 31.62\ \mu\mathrm{S}$ it is $2.42\ \mathrm{MHz}$ ($2.45\ \mathrm{MHz}$ without sidewalls). Compared with a plain diode-loaded stage, current injection roughly doubles the gain but halves the bandwidth, because the same factor that raises $1/g_{m3}$ also lowers the output pole frequency.
