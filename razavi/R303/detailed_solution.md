# Detailed solution - R303

### Set up the input port and small-signal model

Call the input node to the right of $R_S$ node X, with small-signal voltage $V_X$ (written $v_X$ in the low-frequency equivalent circuit below). Define the small-signal port current entering X from $R_S$ as $I_x$ (labeled $i_{in}$ in the diagram), so $V_{in} = V_X + R_S I_x$ when the source is attached. The ideal bias current sources $I_1$ and $I_2$ are AC open circuits, and the fixed potentials $V_{DD}$ and $V_{b2}$ are AC grounds. All transistors operate in saturation with $\lambda = \gamma = 0$.

- NMOS $M_1$ (common gate: source at X, gate at AC ground $V_{b2}$, drain at $V_{out}$): $v_{gs1} = 0 - V_X = -V_X$. Its controlled source points downward from $V_{out}$ to X with value $g_{m1}v_{gs1} = -g_{m1}V_X$.
- NMOS $M_2$ (source follower: drain at AC ground $V_{DD}$, gate at $V_{out}$, source at X): $v_{gs2} = V_{out} - V_X$. Its controlled source points from AC ground into X with value $g_{m2}(V_{out} - V_X)$ (shown as $g_{m2}(v_{out} - v_X)$ in the low-frequency small-signal diagram below, which neglects device capacitances), equivalently drawing $g_{m2}(V_X - V_{out})$ out of X.

<!-- diagram: diagram-01.cir -->

### Low-frequency current balances

At low frequency (neglecting device capacitances), the output node connects only to $M_1$'s drain, the open current source $I_1$, and the open gate of $M_2$. Output KCL gives

$$
g_{m1}v_{gs1} = -g_{m1}V_X = 0 \quad \Longrightarrow \quad V_X = 0.
$$

Writing KCL at node X (current entering from $R_S$ plus currents entering from $M_1$ and $M_2$ equals zero):

$$
I_x + (-g_{m1}V_X) + g_{m2}(V_{out} - V_X) = 0 \quad \Longrightarrow \quad I_x = g_{m1}V_X + g_{m2}(V_X - V_{out}) = -g_{m2}V_{out}.
$$

Since $V_X = 0$ for any finite $I_x$, the low-frequency input impedance is zero and $I_x = V_{in}/R_S$, giving the formal negative voltage ratio:

$$
Z_{in}(0) = \frac{V_X}{I_x} = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = -\frac{1}{g_{m2}R_S}.
$$

### Include the device capacitances

In the standard Chapter 6 high-frequency model, both NMOS bulks are tied to AC ground. Grouping every parasitic capacitance by the nodes it connects:

- At node X to AC ground: $C_{GS1}$ (gate $V_{b2}$ to source X), $C_{SB1}$ (source X to bulk), and $C_{SB2}$ (source X to bulk).
- At $V_{out}$ to AC ground: $C_{GD1}$ (gate $V_{b2}$ to drain $V_{out}$), $C_{DB1}$ (drain $V_{out}$ to bulk), and $C_{GD2}$ (gate $V_{out}$ to drain $V_{DD}$); note $C_{DB2}$ is shorted because both drain and bulk of $M_2$ sit at AC ground.
- Bridging node X and $V_{out}$: $C_{GS2}$ (gate $V_{out}$ to source X).

Define the three lumped capacitances:

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{SB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GD2}, \\
C_F &= C_{GS2}.
\end{aligned}
$$

The grounded capacitances draw $sC_X V_X$ from X and $sC_Y V_{out}$ from $V_{out}$, while the bridging capacitance draws $sC_F(V_X - V_{out})$ from X into $V_{out}$ (equivalently $sC_F(V_{out} - V_X)$ leaving $V_{out}$). Writing the raw KCL equations at $V_{out}$ (sum of currents leaving $V_{out}$ equals zero) and at node X (entering current $I_x$ equals sum of currents leaving X):

$$
-g_{m1}V_X + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0,
$$

$$
I_x = g_{m1}V_X + g_{m2}(V_X - V_{out}) + sC_X V_X + sC_F(V_X - V_{out}).
$$

Collect the $V_{out}$ and $V_X$ terms in both equations:

$$
s(C_Y + C_F)V_{out} = (g_{m1} + sC_F)V_X \quad \Longrightarrow \quad V_{out} = \frac{g_{m1} + sC_F}{s(C_Y + C_F)}\,V_X,
$$

$$
I_x = \left[g_{m1} + g_{m2} + s(C_X + C_F)\right]V_X - (g_{m2} + sC_F)V_{out}.
$$

Substitute $V_{out}$ into the X-node equation and place all terms over the common denominator $s(C_Y + C_F)$:

$$
I_x = \frac{\left[g_{m1} + g_{m2} + s(C_X + C_F)\right]s(C_Y + C_F) - (g_{m2} + sC_F)(g_{m1} + sC_F)}{s(C_Y + C_F)}\,V_X.
$$

Expand the numerator; all three cross-term pairs ($\pm C_F^2 s^2$, $\pm g_{m1}C_F s$, and $\pm g_{m2}C_F s$) cancel identically:

$$
\begin{aligned}
&\left[g_{m1} + g_{m2} + s(C_X + C_F)\right]s(C_Y + C_F) - (g_{m2} + sC_F)(g_{m1} + sC_F) \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F + C_F^2\right]s^2 + (g_{m1} + g_{m2})(C_Y + C_F)s \\
&\qquad - \left[C_F^2 s^2 + (g_{m1} + g_{m2})C_F s + g_{m1}g_{m2}\right] \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}.
\end{aligned}
$$

Therefore, the input impedance at node X is

$$
Z_{in}(s) = \frac{V_X}{I_x} = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}}.
$$

To obtain $H(s) = V_{out}/V_{in}$, substitute $I_x = V_X / Z_{in}(s)$ and $V_X = \dfrac{s(C_Y + C_F)}{g_{m1} + sC_F}V_{out}$ into $V_{in} = V_X + R_S I_x$:

$$
\begin{aligned}
V_{in} &= V_X\left(1 + \frac{R_S}{Z_{in}(s)}\right) \\
&= \frac{s(C_Y + C_F)}{g_{m1} + sC_F}\left(1 + R_S\,\frac{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}}{s(C_Y + C_F)}\right)V_{out} \\
&= \frac{s(C_Y + C_F) + R_S\left\{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}\right\}}{g_{m1} + sC_F}\,V_{out}.
\end{aligned}
$$

Collecting powers of $s$ in the denominator gives the transfer function:

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1} + g_{m2})C_Y\right]s - g_{m1}g_{m2}R_S}.
$$

Setting $s = 0$ gives $H(0) = g_{m1}/(-g_{m1}g_{m2}R_S) = -1/(g_{m2}R_S)$, matching the low-frequency analysis.

### Stability and finite-$r_O$ check

Positive feedback: Increasing $V_X$ tends to raise $V_{out}$ through the common-gate device $M_1$, and the source follower $M_2$ then pulls $V_X$ further upward. With positive capacitances, the denominator of $H(s)$ has a positive $s^2$ coefficient $R_S\left[C_X C_Y + (C_X + C_Y)C_F\right] > 0$ and a negative constant term $-g_{m1}g_{m2}R_S < 0$, so it necessarily has a positive real (right-half-plane) root. Thus the circuit is unstable, and the low-frequency ratio $H(0) = -1/(g_{m2}R_S)$ is the formal small-signal result about the assumed bias point.

Sanity check with finite output resistances: Including finite $r_{O1}$ and $r_{O2}$ in the low-frequency model, output KCL gives $V_{out} = (1 + g_{m1}r_{O1})V_X$, and KCL at node X gives $I_x/V_X = 1/r_{O2} - g_{m1}g_{m2}r_{O1}$. The input impedance $Z_{in}(0) = r_{O2}/(1 - g_{m1}g_{m2}r_{O1}r_{O2})$ is negative whenever $g_{m1}g_{m2}r_{O1}r_{O2} > 1$ and approaches $0^-$ as both output resistances tend to infinity.
