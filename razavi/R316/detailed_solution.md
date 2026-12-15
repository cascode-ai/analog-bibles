# Detailed solution - R316

### 1. Bias the differential half circuit

By differential symmetry the tail node is at small-signal ground. Define the differential input as $V_{in,\mathrm{diff}} = V_{G1} - V_{G2} = 2v_1$ and the differential output as $V_{out,\mathrm{diff}} = V_{out1} - V_{out2} = 2V_{out}$. In the left half circuit, the ideal voltage source applies $v_1 = V_{in,\mathrm{diff}}/2$ to the gate of $M_1$. Its drain node X connects to the diode-connected PMOS $M_3$ and the gate of mirror device $M_5$. At output node Y (voltage $V_{out} = V_{out1}$), the NFET $D$ realizing $R_D$ is diode-connected with gate and drain tied to Y and source and bulk grounded. By antisymmetry, the differential transfer function equals the half-circuit ratio $H(s) = V_{out,\mathrm{diff}}/V_{in,\mathrm{diff}} = V_{out}/v_1$.

Use nominal saturation currents without channel-length modulation: $I_1 = I_3 = I_{SS}/2 = 50\ \mu\mathrm{A}$ and $I_5 = I_D = K I_3 = 100\ \mu\mathrm{A}$. The stated dimensions are effective values. With $C_{ox} = \varepsilon_{ox}/t_{ox} \simeq 3.84\ \mathrm{fF/\mu m^2}$, Table 2.1 mobilities give $\mu_n C_{ox} \simeq 134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox} \simeq 38.4\ \mu\mathrm{A/V^2}$. From the square-law model,

$$
V_{OV} = \sqrt{\frac{2I}{\mu C_{ox}(W/L)}}, \qquad
g_m = \frac{2I}{V_{OV}}.
$$

For $M_1$, $g_{m1} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})} \simeq 1.16\ \mathrm{mS}$. The same relation yields $g_{m3} \simeq 0.277\ \mathrm{mS}$, $g_{m5} = K g_{m3} \simeq 0.554\ \mathrm{mS}$, and $g_{mD} \simeq 1.64\ \mathrm{mS}$. The diode-connected conductances dominate both nodes: the omitted $\lambda I$ output conductances total only about $15\ \mu\mathrm{S}$ at X and $30\ \mu\mathrm{S}$ at Y, compared with $g_{m3} \simeq 277\ \mu\mathrm{S}$ and $g_{mD} \simeq 1640\ \mu\mathrm{S}$. Thus $R_D \simeq 1/g_{mD} \simeq 610\ \Omega$.

### 2. Assemble the capacitances

The two diode-connected voltages give $V_X = V_{DD} - |V_{TP}| - V_{OV3} \simeq 1.84\ \mathrm{V}$ and $V_Y = V_{TN} + V_{OV,D} \simeq 0.822\ \mathrm{V}$. Both diode-connected transistors are in saturation when conducting, and the mirror output transistor has $V_{SD5} = 3 - 0.822 = 2.178\ \mathrm{V} > V_{OV5} \simeq 0.361\ \mathrm{V}$. For $M_1$, the stated saturation assumption requires its DC source voltage to leave at least $V_{OV1} \simeq 0.086\ \mathrm{V}$ of drain headroom.

Although external $C_L = 0$, the intrinsic device capacitances still load nodes X and Y. In saturation, $C_{GS} \simeq \tfrac{2}{3}C_{ox}WL + C_{ov}W$ and $C_{GD} \simeq C_{ov}W$, where $C_{ov}$ uses the Table 2.1 $C_{GDO}$ per unit width (assuming symmetric source/drain overlap). For example, for PMOS $M_3$ ($W_3 = 10\ \mu\mathrm{m}$, $L = 0.5\ \mu\mathrm{m}$, $C_{GDO,p} = 0.3\ \mathrm{fF/\mu m}$) and $M_5$ ($W_5 = 20\ \mu\mathrm{m}$):

$$
C_{GS3} \simeq \frac{2}{3}(3.835\ \mathrm{fF/\mu m^2})(10\ \mu\mathrm{m})(0.5\ \mu\mathrm{m}) + (0.3\ \mathrm{fF/\mu m})(10\ \mu\mathrm{m}) = 12.78 + 3.00 = 15.78\ \mathrm{fF},
$$

and $C_{GD5} = (0.3\ \mathrm{fF/\mu m})(20\ \mu\mathrm{m}) = 6.00\ \mathrm{fF}$.

To estimate drain-bulk junction capacitances, assume an effective drain diffusion length $E = 1.5\ \mu\mathrm{m}$, giving area $A_D = W E$ and perimeter $P_D = 2(W + E)$. At reverse bias $V_R$,

$$
C_{DB} = \frac{C_j A_D}{(1 + V_R/P_B)^{M_J}} + \frac{C_{jsw} P_D}{(1 + V_R/P_B)^{M_{JSW}}}.
$$

For $M_1$, $V_R = V_X \simeq 1.84\ \mathrm{V}$, $A_D = 75\ \mu\mathrm{m^2}$, and $P_D = 103\ \mu\mathrm{m}$. In fF, the bottom and sidewall terms are $0.56(75)/(1 + 1.84/0.9)^{0.45}$ and $0.0035(103)/(1 + 1.84/0.9)^{0.2}$, totaling $25.74\ \mathrm{fF}$. Applying the same formulas to all four devices (with PMOS wells at $V_{DD}$ and NFET bulks at ground) yields:

| Device | $V_R$ (V) | $C_{DB}$ (fF) | Relevant gate capacitances (fF) |
|---|---:|---:|---|
| $M_1$ | 1.84 | 25.74 | $C_{GD1}=20.00$ |
| $M_3$ | 1.16 | 9.37 | $C_{GS3}=15.78$ |
| $M_5$ | 2.18 | 15.34 | $C_{GS5}=31.57$, $C_{GD5}=6.00$ |
| $D$ | 0.822 | 31.68 | $C_{GS,D}=83.92$ |

The gate-to-drain capacitances of the diode-connected devices $M_3$ and $D$ are shorted. Let $C_{Xg}$ and $C_{Yg}$ denote the grounded nodal capacitance sums at X and Y (excluding the bridging capacitor $C_{GD5}$, while including $C_{GD1}$'s self-capacitance at X alongside its feedforward from the driven gate):

$$
\begin{aligned}
C_{Xg} &= C_{GS3} + C_{GS5} + C_{DB3} + C_{DB1} + C_{GD1} \simeq 102.47\ \mathrm{fF}, \\
C_{Yg} &= C_{DB5} + C_{GS,D} + C_{DB,D} \simeq 130.94\ \mathrm{fF}.
\end{aligned}
$$

### 3. Solve for poles and zeros

The small-signal half circuit matches the node and element labels below ($v_1$, $V_X$, $V_{out}$, $C_{GD1}$, $C_{GD5}$, $C_{Xg}$, and $C_{Yg}$):

<!-- diagram: diagram-01.cir -->

Define the total nodal self-capacitances $C_X = C_{Xg} + C_{GD5} \simeq 108.47\ \mathrm{fF}$ and $C_Y = C_{Yg} + C_{GD5} \simeq 136.94\ \mathrm{fF}$. Writing KCL at node X and output node Y ($V_{out}$) gives

$$
\begin{aligned}
(g_{m3} + sC_X)V_X - sC_{GD5}V_{out} &= (sC_{GD1} - g_{m1})v_1, \\
(g_{m5} - sC_{GD5})V_X + (g_{mD} + sC_Y)V_{out} &= 0.
\end{aligned}
$$

Eliminating $V_X$ yields the transfer function

$$
H(s) = \frac{V_{out,\mathrm{diff}}}{V_{in,\mathrm{diff}}} = \frac{V_{out}}{v_1} = \frac{(g_{m1} - sC_{GD1})(g_{m5} - sC_{GD5})}{D(s)},
$$

where

$$
D(s) = (g_{m3} + sC_X)(g_{mD} + sC_Y) + sC_{GD5}(g_{m5} - sC_{GD5}) = (C_X C_Y - C_{GD5}^2)s^2 + (g_{m3}C_Y + g_{mD}C_X + g_{m5}C_{GD5})s + g_{m3}g_{mD}.
$$

Substituting $C_X = 108.47\ \mathrm{fF}$, $C_Y = 136.94\ \mathrm{fF}$, and $C_{GD5} = 6.00\ \mathrm{fF}$ gives coefficients of $s^2$, $s$, and $1$ equal to $1.482\times 10^{-26}\ \mathrm{F^2}$, $2.190\times 10^{-16}\ \mathrm{S\cdot F}$, and $4.538\times 10^{-7}\ \mathrm{S^2}$. The two roots are approximately $s_{p1} \approx -2.49\times 10^9\ \mathrm{rad/s}$ ($0.40\ \mathrm{GHz}$) and $s_{p2} \approx -1.23\times 10^{10}\ \mathrm{rad/s}$ ($1.96\ \mathrm{GHz}$). Mirror node X has the larger small-signal resistance $1/g_{m3} \simeq 3.61\ \mathrm{k\Omega}$ and therefore sets the dominant pole. Using zero-bias junction capacitances for comparison yields $0.33\ \mathrm{GHz}$ and $1.66\ \mathrm{GHz}$, showing the sensitivity of the pole estimate to junction geometry and reverse bias. Because the input is driven by an ideal voltage source, there is no independent input-node pole.

The numerator factors vanish at two positive real (RHP) zeros:

$$
s_{z1} = +\frac{g_{m1}}{C_{GD1}} \approx +5.79\times 10^{10}\ \mathrm{rad/s}\ (9.22\ \mathrm{GHz}), \qquad
s_{z2} = +\frac{g_{m5}}{C_{GD5}} \approx +9.23\times 10^{10}\ \mathrm{rad/s}\ (14.7\ \mathrm{GHz}).
$$

At each zero, direct capacitive feedforward through $C_{GD1}$ or $C_{GD5}$ cancels the corresponding transconductance current at positive real $s$. At DC ($s = 0$), the transfer function reduces to $H(0) = g_{m1}g_{m5}/(g_{m3}g_{mD}) = g_{m1}K R_D \simeq +1.41$.
