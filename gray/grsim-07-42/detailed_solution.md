# Detailed solution - grsim-07-42

The folding nodes (drain of $M_1$ / source of $M_{1A}$, and symmetrically drain of $M_2$ / source of $M_{2A}$) are low-impedance nodes loaded by several device capacitances, so their nondominant pole lies far above the unity-gain frequency set by $g_{m1}$ and $C_L$. To estimate this pole with the short-circuit time-constant method, we first lump all parallel capacitances at the folding node into a single equivalent node capacitance $C_X$, then short-circuit the capacitors at all other nodes to find the resistance $R_X$ across $C_X$. Because the two differential signal paths sum in parallel at the output, their identical folding-node poles reduce to a single net pole in the overall transfer function. The phase shift at the unity-gain frequency follows from $-\arctan(\omega_u/|p_{nd}|)$, and ngspice verifies the operating point, pole locations, and phase budget.

### Step 1 — DC operating point and small-signal parameters

At the folding node $d_1$ (drain of $M_1$ and $M_{11}$, source of $M_{1A}$), both $100\ \mu\mathrm{A}$ bias currents flow downward into $d_1$ — $100\ \mu\mathrm{A}$ from the $p$-channel input transistor $M_1$ and $100\ \mu\mathrm{A}$ from the $p$-channel mirror ($M_3$–$M_{3A}$) downward through the $n$-channel cascode $M_{1A}$ — and $n$-channel current sink $M_{11}$ sinks their sum of $200\ \mu\mathrm{A}$ to $-V_{SS}$. The right half ($M_2$, $M_{2A}$, $M_{12}$) is identical.

With all transistors in saturation ($\lambda=0$, $\gamma=0$), the overdrive voltage and transconductance of each device follow from the square-law model:

$$
|V_{ov}| = \sqrt{\frac{2|I_D|}{\mu C_{ox}(W/L)}}, \qquad g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|}.
$$

Evaluating the required values:

- Input pair ($M_1$, $M_2$) and mirror devices ($M_3$, $M_{3A}$, $M_4$, $M_{4A}$), $p$-channel with $W/L = 10$, $|I_D| = 100\ \mu\mathrm{A}$:
  $$
  |V_{ov1}| = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(30\ \mu\mathrm{A/V^2})(10)}} = 0.8165\ \mathrm{V}, \qquad g_{m1} = \sqrt{2(30\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.2449\ \mathrm{mA/V}.
  $$
- Tail current source $M_5$, $p$-channel with $W/L = 10$, $|I_D| = 200\ \mu\mathrm{A}$:
  $$
  |V_{ov5}| = \sqrt{\frac{2(200\ \mu\mathrm{A})}{(30\ \mu\mathrm{A/V^2})(10)}} = 1.1547\ \mathrm{V}.
  $$
- Cascode devices ($M_{1A}$, $M_{2A}$), $n$-channel with $W/L = 10$, $I_D = 100\ \mu\mathrm{A}$:
  $$
  V_{ov1A} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(10)}} = 0.5774\ \mathrm{V}, \qquad g_{m1A} = \sqrt{2(60\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.3464\ \mathrm{mA/V}, \qquad \frac{1}{g_{m1A}} = 2.887\ \mathrm{k\Omega}.
  $$
- Bottom current sinks ($M_{11}$, $M_{12}$), $n$-channel with doubled width $W/L = 20$, $I_D = 200\ \mu\mathrm{A}$:
  $$
  V_{ov11} = \sqrt{\frac{2(200\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(20)}} = 0.5774\ \mathrm{V}.
  $$

The given condition $V_{GD11} = V_{GD12} = 0$ sets $V_{DS11} = V_{GS11} = V_t + V_{ov11} = 1.2774\ \mathrm{V} > V_{ov11}$, placing $M_{11}$ and $M_{12}$ firmly in saturation and fixing the folding-node dc voltage (and hence $V_{\text{BIAS2}}$) for SPICE verification.

### Step 2 — Capacitance at the folding node

Because $v_i$ is an ideal voltage drive, the gates of $M_{11}$ and $M_{1A}$ are biased from low-impedance points, and all transistor bodies are tied to the ac-ground supply rails ($V_{DD}$ for $p$-channel, $-V_{SS}$ for $n$-channel), every device capacitance touching the drain of $M_1$ (node $d_1$) connects directly between $d_1$ and ac ground. We first combine these parallel capacitances into a single lumped node capacitance $C_X$ (combining parallel capacitors avoids creating a capacitive loop before applying short-circuit time constants):

| Capacitor | Connection | Value |
|---|---|---|
| $C_{gd1}$ | $d_1$ to $v_{i+}$ (ac ground) | 3 fF |
| $C_{db1}$ | $d_1$ to $V_{DD}$ (ac ground) | 10 fF |
| $C_{gd11}$ (doubled width) | $d_1$ to $V_{\text{BIAS3}}$ (ac ground) | 6 fF |
| $C_{db11}$ (doubled width) | $d_1$ to $-V_{SS}$ (ac ground) | 20 fF |
| $C_{gs1A}$ | $d_1$ to $V_{\text{BIAS2}}$ (ac ground) | 20 fF |
| $C_{sb1A}$ | $d_1$ to $-V_{SS}$ (ac ground) | 10 fF |
| Total $C_{X}$ | $d_1$ to ac ground | 69 fF |

### Step 3 — Resistance and nondominant pole

Applying the short-circuit time-constant method to $C_X$, we short-circuit all capacitors at other nodes (including $C_L$ and the mirror capacitances) and compute the small-signal resistance $R_X$ across $C_X$. Three transistors meet at node $d_1$:

- With $\lambda=0$, the drains of $M_1$ and $M_{11}$ present infinite output resistance ($r_{o1} = r_{o11} = \infty$).
- Looking into the source of $M_{1A}$, its gate is at ac ground and $\gamma=0$ (no body effect), so a test voltage $v_x$ at $d_1$ produces $v_{gs1A} = -v_x$ and draws a small-signal current $g_{m1A}v_x$ (with $\lambda = 0$, this resistance is $1/g_{m1A}$ regardless of the impedance at $M_{1A}$'s drain).

Hence

$$
R_X = \infty \parallel \infty \parallel \frac{1}{g_{m1A}} = 2.887\ \mathrm{k\Omega}.
$$

Because $d_1$ has no floating capacitance to any other non-ground node and $r_{o1A} = \infty$ decouples $d_1$ from the mirror, the short-circuit time constant yields the exact folding-node pole:

$$
\tau_X = R_X C_X = (2.887\ \mathrm{k\Omega})(69\ \mathrm{fF}) = 0.1992\ \mathrm{ns}, \qquad |p_{nd}| = \frac{1}{\tau_X} = 5.020\times10^{9}\ \mathrm{rad/s}\ (799.0\ \mathrm{MHz}).
$$

Node $d_2$ (drain of $M_2$, drain of $M_{12}$, source of $M_{2A}$) is identical in device sizes, capacitances, and bias currents, so it has the same pole $p_{nd} = -5.020\times10^{9}\ \mathrm{rad/s}$.

### Step 4 — Unity-gain frequency and phase shift

The output node is high-impedance (infinite dc resistance with $\lambda=0$), so the dominant pole lies at the output and the open-loop gain rolls off as $G_m/(sC_{\text{out}})$ near $\omega_u$. For a differential input $v_{g1} = +v_i/2$, $v_{g2} = -v_i/2$, the tail node is a virtual ac ground and the two half-circuits inject equal-magnitude currents that add in parallel at the output:

- $M_1$ reduces its downward drain current by $g_{m1}(v_i/2)$, which increases the current pulled down through $M_{1A}$ and the cascode mirror (with current transfer ratio $A_m(s)$, $A_m(0)=1$) by $+\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}\,A_m(s)$ into $v_o$.
- $M_2$ increases its downward drain current by $g_{m1}(v_i/2)$, which reduces the current pulled down from $v_o$ through $M_{2A}$ by $-\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}$, contributing $+\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}$ into $v_o$.

Summing both parallel paths (ignoring the very high-frequency $C_{gd1,2}$ feedforward zero at $+g_{m1}/C_{gd1}$):

$$
i_{\text{out}}(s) = \frac{g_{m1} v_i/2}{1 + s/|p_{nd}|}\,A_m(s) + \frac{g_{m1} v_i/2}{1 + s/|p_{nd}|} = \frac{g_{m1} v_i}{1 + s/|p_{nd}|}\cdot\frac{1 + A_m(s)}{2}.
$$

Two key results follow immediately:

1. At low and mid frequencies ($A_m \approx 1$), the overall transconductance is $G_m = g_{m1}$, giving the unity-gain frequency
   $$
   \omega_u = \frac{g_{m1}}{C_L} = \frac{0.2449\ \mathrm{mA/V}}{1\ \mathrm{pF}} = 2.449\times10^{8}\ \mathrm{rad/s}\ (39.0\ \mathrm{MHz}).
   $$
   Including the $26\ \mathrm{fF}$ of output drain capacitance ($C_{db4A}+C_{gd4A}+C_{db2A}+C_{gd2A} = 10+3+10+3 = 26\ \mathrm{fF}$) lowers this slightly to $\omega_u = 2.387\times10^{8}\ \mathrm{rad/s}$ ($38.0\ \mathrm{MHz}$). (In the full circuit, $1\text{:}1$ mirror feedback through $C_{gd4A}$ doubles its effective capacitance to $6\ \mathrm{fF}$, giving $C_{\text{out,eff}} = 1.029\ \mathrm{pF}$ and $37.9\ \mathrm{MHz}$ before mirror roll-off.)
2. Because the two identical folding-node poles sit in **parallel** signal paths rather than in cascade, the common factor $(1 + s/|p_{nd}|)^{-1}$ factors out **once** (the duplicate pole cancels with a coincident zero at $p_{nd}$). Therefore both folding nodes together contribute only a single pole's phase lag at $\omega_u$:
   $$
   \Delta\phi = -\arctan\!\left(\frac{\omega_u}{|p_{nd}|}\right) = -\arctan\!\left(\frac{2.449\times10^{8}}{5.020\times10^{9}}\right) = -\arctan(0.0488) \approx -2.8^\circ
   $$
   ($-2.7^\circ$ when output parasitic capacitances are included). Because $\omega_u \ll |p_{nd}|$, the folding-node pole consumes less than $3^\circ$ of phase margin.

### Step 5 — SPICE verification

Choosing symmetric supplies $V_{DD} = +3\ \mathrm{V}$ and $-V_{SS} = -3\ \mathrm{V}$ with zero input common-mode voltage ($V_{G1} = V_{G2} = 0$), the bias voltages follow directly from the overdrive voltages of Step 1 and the condition $V_{GD11} = V_{GD12} = 0$:

- $V_{\text{BIAS1}} = V_{DD} - (|V_t| + |V_{ov5}|) = 3 - (0.7 + 1.1547) = 1.1453\ \mathrm{V}$,
- $V_{\text{BIAS3}} = -V_{SS} + (V_t + V_{ov11}) = -3 + (0.7 + 0.57735) = -1.72265\ \mathrm{V}$,
- $V_{D1} = V_{D2} = V_{\text{BIAS3}} = -1.72265\ \mathrm{V}$ (since $V_{GD11} = V_{GD12} = 0$),
- $V_{\text{BIAS2}} = V_{D1} + (V_t + V_{ov1A}) = -1.72265 + (0.7 + 0.57735) = -0.4453\ \mathrm{V}$.

The ngspice deck below uses level-1 models with $\lambda = 0$, $\gamma = 0$ (which have zero built-in capacitance when `tox`, `cgso`, `cgdo`, and junction parameters are omitted) and adds all given bias-point capacitances explicitly ($M_{11}$ and $M_{12}$ have $W = 20\ \mu\mathrm{m}$ and doubled capacitances). A $1\ \mathrm{G\Omega}$ resistor at the output defines the dc operating point ($V_O \approx 0\ \mathrm{V}$) while keeping the dominant pole near $972\ \mathrm{rad/s}$.

```spice
* grsim-07-42 CMOS folded cascode (complete bias-point capacitances)
.model nm nmos level=1 kp=60u vto=0.7 lambda=0 gamma=0
.model pm pmos level=1 kp=30u vto=-0.7 lambda=0 gamma=0
VDD vdd 0 3
VSS vss 0 -3
VB1 b1 0 1.1453
VB2 b2 0 -0.4453
VB3 b3 0 -1.72265
Vp inp 0 dc 0 ac 0.5
Vn inn 0 dc 0 ac -0.5
M5  t  b1  vdd vdd pm w=10u l=1u
M1  d1 inp t   vdd pm w=10u l=1u
M2  d2 inn t   vdd pm w=10u l=1u
M11 d1 b3  vss vss nm w=20u l=1u
M12 d2 b3  vss vss nm w=20u l=1u
M1A x  b2  d1  vss nm w=10u l=1u
M2A o  b2  d2  vss nm w=10u l=1u
M3  y  y   vdd vdd pm w=10u l=1u
M3A x  x   y   vdd pm w=10u l=1u
M4  z  y   vdd vdd pm w=10u l=1u
M4A o  x   z   vdd pm w=10u l=1u
CL  o  0   1p
Rdc o  0   1G
* Folding nodes d1 and d2 (69 fF each)
Cgd1  inp d1  3f
Cdb1  d1  vdd 10f
Cgd11 b3  d1  6f
Cdb11 d1  vss 20f
Cgs1A b2  d1  20f
Csb1A d1  vss 10f
Cgd2  inn d2  3f
Cdb2  d2  vdd 10f
Cgd12 b3  d2  6f
Cdb12 d2  vss 20f
Cgs2A b2  d2  20f
Csb2A d2  vss 10f
* Tail node t
Cgd5  b1  t   3f
Cdb5  t   vdd 10f
Cgs1  inp t   20f
Csb1  t   vdd 10f
Cgs2  inn t   20f
Csb2  t   vdd 10f
* Cascode mirror nodes y, x, z and output node o
Cgd1A b2  x   3f
Cdb1A x   vss 10f
Cgs3  y   vdd 20f
Cdb3  y   vdd 10f
Cgs3A x   y   20f
Csb3A y   vdd 10f
Cdb3A x   vdd 10f
Cgs4  y   vdd 20f
Cgd4  y   z   3f
Cdb4  z   vdd 10f
Cgs4A x   z   20f
Csb4A z   vdd 10f
Cgd4A x   o   3f
Cdb4A o   vdd 10f
Cgd2A b2  o   3f
Cdb2A o   vss 10f
.ac dec 500 1k 10G
.pz inp inn o 0 vol pz
.end
```

The dc operating point confirms $I_{D5} = I_{D11} = I_{D12} = 200.0\ \mu\mathrm{A}$, all remaining drain currents equal to $100.0\ \mu\mathrm{A}$, $V_{D1} = V_{D2} = -1.7227\ \mathrm{V}$ ($V_{GD11} = V_{GD12} = 0\ \mathrm{V}$), $V_t = 1.516\ \mathrm{V}$, $V_y = V_z = 1.484\ \mathrm{V}$, $V_x = -0.033\ \mathrm{V}$, and $V_O \approx 0\ \mathrm{V}$, with every device well inside saturation ($|V_{DS}| > |V_{ov}|$).

| Quantity | Hand calculation | ngspice |
|---|---|---|
| Folding-node pole $|p_{nd}|$ | $5.02\times10^{9}\ \mathrm{rad/s}$ ($799\ \mathrm{MHz}$) | $5.02\times10^{9}\ \mathrm{rad/s}$ ($799\ \mathrm{MHz}$) |
| Dominant mirror pole | — | $1.96\times10^{9}\ \mathrm{rad/s}$ ($312\ \mathrm{MHz}$) |
| Unity-gain frequency $f_u$ | $39.0\ \mathrm{MHz}$ ($38.0\ \mathrm{MHz}$ with output parasitics) | $37.6\ \mathrm{MHz}$ |
| Total phase at $f_u$ | $-90^\circ - 2.7^\circ$ (folding pole only) | $-96.62^\circ$ |
| Phase at $f_u$ without folding-node caps | $-90^\circ$ (ignoring mirror) | $-93.76^\circ$ |

Removing all 12 capacitors connected to $d_1$ and $d_2$ changes the phase at the unity-gain frequency from $-96.62^\circ$ to $-93.76^\circ$, a shift of $-2.86^\circ$ ($\approx -2.9^\circ$). This breaks down cleanly into $-2.70^\circ = -\arctan(37.61/799.0)$ from the net folding-node pole itself plus $-0.17^\circ$ from the right-half-plane feedforward zero of $C_{gd1}$ and $C_{gd2}$ at $+g_{m1}/C_{gd1} = +8.16\times10^{10}\ \mathrm{rad/s}$ ($13.0\ \mathrm{GHz}$), closely matching the $2.7^\circ$–$2.8^\circ$ hand estimate. The remaining $-3.76^\circ$ ($\approx -3.8^\circ$) of excess phase — as well as the slight reduction of $f_u$ from $37.9\ \mathrm{MHz}$ to $37.6\ \mathrm{MHz}$ — comes from the cascode current mirror ($M_3$–$M_{4A}$), which carries half of the differential signal and has its dominant pole at $-1.96\times10^{9}\ \mathrm{rad/s}$ ($312\ \mathrm{MHz}$), partially compensated by path-summing complex zeros near $689\ \mathrm{MHz}$.
