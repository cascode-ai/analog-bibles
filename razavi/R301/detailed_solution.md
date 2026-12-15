# Detailed solution - R301

### Set up the input port and small-signal model

Call the input node to the right of $R_S$ node X, with small-signal voltage $V_X$. Define the small-signal port current entering X from $R_S$ as $I_x$ (labeled $i_{in}$ in the low-frequency equivalent circuit below), so $V_{in} = V_X + R_S I_x$ when the source is attached. The ideal bias current sources $I_1$ and $I_2$ are AC open circuits, and the fixed potentials $V_{DD}$ and $V_b$ are AC grounds. All transistors operate in saturation with $\lambda = \gamma = 0$.

- NMOS $M_1$ (common gate: source at X, gate at AC ground $V_b$, drain at $V_{out}$): $v_{gs1} = 0 - V_X = -V_X$. Its controlled source points downward from $V_{out}$ to X with value $g_{m1}v_{gs1} = -g_{m1}V_X$.
- PMOS $M_2$ (common source: source at AC ground $V_{DD}$, gate at $V_{out}$, drain at X): $v_{gs2} = V_{out} - 0 = V_{out}$. Raising $V_{out}$ reduces its DC injection into X, so its controlled source points downward from X to AC ground with value $g_{m2}v_{out} = g_{m2}V_{out}$ (shown as $g_{m2}v_{out}$ in the low-frequency small-signal diagram below, which neglects device capacitances).

<!-- diagram: diagram-01.cir -->

### Low-frequency current balances

At low frequency (neglecting device capacitances), the output node connects only to $M_1$'s drain, the open current source $I_1$, and the open gate of $M_2$. Output KCL gives

$$
g_{m1}v_{gs1} = -g_{m1}V_X = 0 \quad \Longrightarrow \quad V_X = 0.
$$

Writing KCL at node X (current entering from $R_S$ plus current arriving from $M_1$ equals current leaving through $M_2$):

$$
I_x + (-g_{m1}V_X) = g_{m2}V_{out} \quad \Longrightarrow \quad I_x = g_{m1}V_X + g_{m2}V_{out} = g_{m2}V_{out}.
$$

Since $V_X = 0$ for any finite input current $I_x$, the low-frequency input impedance is zero, all of $V_{in}$ drops across $R_S$ ($I_x = V_{in}/R_S$), and $V_{out} = I_x/g_{m2}$:

$$
Z_{in}(0) = \frac{V_X}{I_x} = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{1}{g_{m2}R_S}.
$$

### Include the device capacitances

In the standard Chapter 6 high-frequency model, the transistor bulks are tied to AC ground ($p$-substrate to ground and $n$-well to $V_{DD}$). Grouping every parasitic capacitance by the nodes it connects:

- At node X to AC ground: $C_{GS1}$ (gate $V_b$ to source X), $C_{SB1}$ (source X to bulk), and $C_{DB2}$ (drain X to bulk).
- At $V_{out}$ to AC ground: $C_{GD1}$ (gate $V_b$ to drain $V_{out}$), $C_{DB1}$ (drain $V_{out}$ to bulk), and $C_{GS2}$ (gate $V_{out}$ to source $V_{DD}$); note $C_{SB2}$ is shorted because both source and bulk of $M_2$ sit at AC ground.
- Bridging node X and $V_{out}$: $C_{GD2}$ (gate $V_{out}$ to drain X).

Define the three lumped capacitances:

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2}, \\
C_F &= C_{GD2}.
\end{aligned}
$$

The grounded capacitances draw $sC_X V_X$ from X and $sC_Y V_{out}$ from $V_{out}$, while the bridging capacitance draws $sC_F(V_X - V_{out})$ from X into $V_{out}$ (equivalently $sC_F(V_{out} - V_X)$ leaving $V_{out}$). Writing the raw KCL equations at $V_{out}$ (sum of currents leaving $V_{out}$ equals zero) and at node X (entering current $I_x$ equals sum of currents leaving X):

$$
-g_{m1}V_X + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0,
$$

$$
I_x = g_{m1}V_X + g_{m2}V_{out} + sC_X V_X + sC_F(V_X - V_{out}).
$$

Collect the $V_{out}$ and $V_X$ terms in both equations:

$$
s(C_Y + C_F)V_{out} = (g_{m1} + sC_F)V_X \quad \Longrightarrow \quad V_{out} = \frac{g_{m1} + sC_F}{s(C_Y + C_F)}\,V_X,
$$

$$
I_x = \left[g_{m1} + s(C_X + C_F)\right]V_X + (g_{m2} - sC_F)V_{out}.
$$

Substitute $V_{out}$ into the X-node equation and place all terms over the common denominator $s(C_Y + C_F)$:

$$
I_x = \frac{\left[g_{m1} + s(C_X + C_F)\right]s(C_Y + C_F) + (g_{m2} - sC_F)(g_{m1} + sC_F)}{s(C_Y + C_F)}\,V_X.
$$

Expand the numerator; both the $\pm C_F^2 s^2$ terms and the $\pm g_{m1}C_F s$ terms cancel identically:

$$
\begin{aligned}
&\left[g_{m1} + s(C_X + C_F)\right]s(C_Y + C_F) + (g_{m2} - sC_F)(g_{m1} + sC_F) \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F + C_F^2\right]s^2 + g_{m1}(C_Y + C_F)s \\
&\qquad + g_{m1}g_{m2} + (g_{m2} - g_{m1})C_F s - C_F^2 s^2 \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}.
\end{aligned}
$$

Hence the input impedance at node X is

$$
Z_{in}(s) = \frac{V_X}{I_x} = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}}.
$$

As $s \to 0$, $Z_{in}(s) \approx s\,\dfrac{C_Y + C_F}{g_{m1}g_{m2}} \to 0$, exhibiting an inductive input impedance at low frequency and recovering $Z_{in}(0) = 0$.

To obtain $H(s) = V_{out}/V_{in}$, substitute $I_x = V_X / Z_{in}(s)$ and $V_X = \dfrac{s(C_Y + C_F)}{g_{m1} + sC_F}V_{out}$ into $V_{in} = V_X + R_S I_x$:

$$
\begin{aligned}
V_{in} &= V_X\left(1 + \frac{R_S}{Z_{in}(s)}\right) \\
&= \frac{s(C_Y + C_F)}{g_{m1} + sC_F}\left(1 + R_S\,\frac{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}}{s(C_Y + C_F)}\right)V_{out} \\
&= \frac{s(C_Y + C_F) + R_S\left\{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}\right\}}{g_{m1} + sC_F}\,V_{out}.
\end{aligned}
$$

Collecting powers of $s$ in the denominator gives the transfer function:

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1}C_Y + g_{m2}C_F)\right]s + g_{m1}g_{m2}R_S}.
$$

Setting $s = 0$ yields $H(0) = g_{m1}/(g_{m1}g_{m2}R_S) = +1/(g_{m2}R_S)$, consistent with the low-frequency analysis.

Sanity check with finite output resistances: If finite $r_{O1}$ and $r_{O2}$ are included in the low-frequency model, output KCL still forces the total current in the $M_1$ branch to be zero, so $V_{out} = (1 + g_{m1}r_{O1})V_X$. KCL at node X then yields $I_x/V_X = g_{m2}(1 + g_{m1}r_{O1}) + 1/r_{O2}$, whose reciprocal vanishes in the ideal $\lambda \to 0$ limit.
