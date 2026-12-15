# Detailed solution - R302

### Set up the input port and small-signal model

Call the input node to the right of $R_S$ node X, with small-signal voltage $V_X$. Define the small-signal port current entering X from $R_S$ as $I_x$ (labeled $i_{in}$ in the low-frequency small-signal diagram below), so $V_{in} = V_X + R_S I_x$ when the source is attached. The ideal bias current sources $I_1$ and $I_2$ are AC open circuits, and the fixed potentials $V_{DD}$, $V_{b1}$, and $V_{b2}$ are AC grounds. All transistors operate in saturation with $\lambda = \gamma = 0$.

Both transistors have grounded gates in the small-signal model and connect only between node X and $V_{out}$:

- NMOS $M_1$ (source at X, drain at $V_{out}$, gate at AC ground): $v_{gs1} = 0 - V_X = -V_X$. Its controlled source points from drain ($V_{out}$) to source (X) with value $g_{m1}v_{gs1} = -g_{m1}V_X$.
- PMOS $M_2$ (source at $V_{out}$, drain at X, gate at AC ground): $v_{gs2} = 0 - V_{out} = -V_{out}$. In the diagram, its controlled source points from drain (X) to source ($V_{out}$) with value $g_{m2}v_{gs2} = -g_{m2}V_{out}$, which is equivalent to a current of $+g_{m2}V_{out}$ flowing downward from $V_{out}$ to X.

<!-- diagram: diagram-01.cir -->

### Low-frequency current balances

At low frequency (neglecting device capacitances), both controlled currents are purely internal to the two-node island formed by X and $V_{out}$.

Writing KCL at the output node (sum of currents leaving $V_{out}$ equals zero):

$$
g_{m1}v_{gs1} - g_{m2}v_{gs2} = -g_{m1}V_X + g_{m2}V_{out} = 0 \quad \Longrightarrow \quad V_{out} = +\frac{g_{m1}}{g_{m2}}V_X.
$$

Writing KCL at node X (current entering from $R_S$ plus currents arriving from $V_{out}$ equals zero):

$$
I_x + \left(-g_{m1}V_X + g_{m2}V_{out}\right) = 0.
$$

Because the bracketed term is already zero by KCL at $V_{out}$, we obtain $I_x = 0$ for any nonzero $V_X$. Hence no signal current flows through $R_S$, giving $V_X = V_{in}$ and

$$
Z_{in}(0) = \frac{V_X}{I_x} = \infty, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{g_{m1}}{g_{m2}}.
$$

### Include the device capacitances

In the standard high-frequency MOSFET model, the NMOS ($M_1$) bulk ($p$-substrate) is tied to ground and the PMOS ($M_2$) bulk ($n$-well) is tied to $V_{DD}$, so both bulks are at AC ground. Because $\gamma = 0$, neither transistor introduces a body-effect transconductance ($g_{mb1} = g_{mb2} = 0$), while the source-bulk and drain-bulk junction capacitances to the AC-grounded bulks remain. Grouping every parasitic capacitance by the nodes it connects:

- At node X to AC ground: $C_{GS1}$ (gate $V_{b2}$ to source X), $C_{SB1}$ (source X to bulk/ground), $C_{GD2}$ (gate $V_{b1}$ to drain X), and $C_{DB2}$ (drain X to bulk/$V_{DD}$).
- At $V_{out}$ to AC ground: $C_{GD1}$ (gate $V_{b2}$ to drain $V_{out}$), $C_{DB1}$ (drain $V_{out}$ to bulk/ground), $C_{GS2}$ (gate $V_{b1}$ to source $V_{out}$), and $C_{SB2}$ (source $V_{out}$ to bulk/$V_{DD}$).
- Between node X and $V_{out}$: none of the overlap or junction capacitances bridge the two nodes directly (and $C_{GB1}$, $C_{GB2}$ sit between AC grounds and have no effect).

Define the two grounded nodal capacitances:

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{GD2} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2} + C_{SB2}.
\end{aligned}
$$

The grounded capacitances draw $sC_X V_X$ from node X and $sC_Y V_{out}$ from $V_{out}$. Writing the exact KCL equations at $V_{out}$ (sum of currents leaving $V_{out}$ is zero) and at X (current entering from $R_S$ equals currents leaving X) gives

$$
-g_{m1}V_X + g_{m2}V_{out} + sC_Y V_{out} = 0,
$$

$$
I_x = g_{m1}V_X - g_{m2}V_{out} + sC_X V_X = (g_{m1} + sC_X)V_X - g_{m2}V_{out}.
$$

From the output KCL equation,

$$
(g_{m2} + sC_Y)V_{out} = g_{m1}V_X \quad \Longrightarrow \quad V_{out} = \frac{g_{m1}}{g_{m2} + sC_Y}V_X.
$$

Substitute $V_{out}$ into the KCL equation at X and place the terms over the common denominator $(g_{m2} + sC_Y)$:

$$
\begin{aligned}
I_x &= \left[(g_{m1} + sC_X) - \frac{g_{m1}g_{m2}}{g_{m2} + sC_Y}\right]V_X \\
&= \frac{(g_{m1} + sC_X)(g_{m2} + sC_Y) - g_{m1}g_{m2}}{g_{m2} + sC_Y}\,V_X.
\end{aligned}
$$

Expanding the numerator cancels the constant term $g_{m1}g_{m2}$ identically and exposes a factor of $s$:

$$
\begin{aligned}
(g_{m1} + sC_X)(g_{m2} + sC_Y) - g_{m1}g_{m2}
&= g_{m1}g_{m2} + s(g_{m1}C_Y + g_{m2}C_X) + s^2 C_X C_Y - g_{m1}g_{m2} \\
&= s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right].
\end{aligned}
$$

Therefore, the input impedance at node X is

$$
Z_{in}(s) = \frac{V_X}{I_x} = \frac{g_{m2} + sC_Y}{s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}.
$$

Notice that as $s \to 0$, $Z_{in}(s) \approx \dfrac{1}{s\left(C_X + \dfrac{g_{m1}}{g_{m2}}C_Y\right)} \to \infty$, recovering the infinite low-frequency input impedance.

To find the transfer function $H(s) = V_{out}/V_{in}$, substitute $I_x = V_X / Z_{in}(s)$ and $V_X = \dfrac{g_{m2} + sC_Y}{g_{m1}}V_{out}$ into $V_{in} = V_X + R_S I_x$:

$$
\begin{aligned}
V_{in} &= V_X\left(1 + \frac{R_S}{Z_{in}(s)}\right) \\
&= \frac{g_{m2} + sC_Y}{g_{m1}}\left(1 + \frac{R_S s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}{g_{m2} + sC_Y}\right)V_{out} \\
&= \frac{g_{m2} + sC_Y + R_S s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}{g_{m1}}\,V_{out}.
\end{aligned}
$$

Inverting and collecting powers of $s$ in the denominator gives the transfer function:

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1}}{R_S C_X C_Y s^2 + \left[C_Y + R_S(g_{m1}C_Y + g_{m2}C_X)\right]s + g_{m2}}.
$$

At $s = 0$, $H(0) = +g_{m1}/g_{m2}$, matching the low-frequency result.
