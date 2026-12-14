# Detailed solution - R300

### Identify the input port and transistor connections

The input impedance $Z_{in}$ is measured looking into node X, to the right of $R_S$. Take $I_x$ positive into that port. With the signal generator attached, $V_{in} = V_X + R_S I_x$.

Both transistors operate in saturation. $M_1$ is a common-source NMOS with gate at X, drain at the output ($V_{out}$), and source at ground. $M_2$ is a common-gate PMOS with source at $V_{out}$, drain at X, and gate at the fixed bias $V_b$ (AC ground). The ideal current sources $I_1$ and $I_2$ are AC opens. Fig. 6.60(c) explicitly marks $\lambda = \gamma = 0$, so $r_{O1}, r_{O2} \to \infty$ and $g_{mb2} = 0$. Since $v_{sg2} = V_{out} - 0 = V_{out}$, the incremental PMOS source-to-drain current flowing from $V_{out}$ to X is $g_{m2}V_{out}$.

<!-- diagram: diagram-01.cir -->

The small-signal diagram above shows the low-frequency (capacitance-free) core; the device capacitances $C_X$, $C_Y$, and $C_F$ are added in parallel with the corresponding nodes in the frequency-response step below.

### Low-frequency current balances

At $s = 0$, KCL at the output node gives

$$
g_{m1}V_X + g_{m2}V_{out} = 0 \quad\Longrightarrow\quad V_{out} = -\frac{g_{m1}}{g_{m2}}\,V_X.
$$

At node X, the current $g_{m2}V_{out}$ entering from $M_2$ is balanced by $I_x$:

$$
I_x + g_{m2}V_{out} = 0 \quad\Longrightarrow\quad I_x = -g_{m2}V_{out} = g_{m1}V_X.
$$

Thus $V_{in} = V_X + R_S I_x = (1 + g_{m1}R_S)V_X$, yielding

$$
Z_{in}(0) = \frac{1}{g_{m1}}, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{g_{m1}}{g_{m2}(1 + g_{m1}R_S)}.
$$

### Include the transistor capacitances

Take the substrates at AC ground (NMOS bulk at ground, PMOS bulk at $V_{DD}$). Because Fig. 6.60(c) sets $\gamma = 0$, the body transconductance $g_{mb2}$ is zero, while the physical source–bulk junction capacitance $C_{SB2}$ still connects $V_{out}$ to AC ground. Moreover, because the gate of $M_2$ is at AC ground ($V_b$), $C_{GD2}$ shunts X to AC ground and $C_{GS2}$ shunts $V_{out}$ to AC ground; neither bridges X and $V_{out}$. In saturation ($C_{GB}$ neglected):

$$
C_X = C_{GS1} + C_{DB2} + C_{GD2}, \qquad C_F = C_{GD1}, \qquad C_Y = C_{DB1} + C_{SB2} + C_{GS2}.
$$

The shunt currents to AC ground are $sC_X V_X$ and $sC_Y V_{out}$, and the bridge draws $sC_F(V_X - V_{out})$ from X (and the opposite current from $V_{out}$). Adding these to KCL at both nodes gives:

- Output node ($V_{out}$): $g_{m1}V_X + g_{m2}V_{out} + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0 \Rightarrow B V_{out} = N V_X$.
- Input node (X): $I_x = -g_{m2}V_{out} + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$.

Here

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= g_{m2} + s(C_Y + C_F),\\
P &= s(C_X + C_F), & Q &= -(g_{m2} + sC_F).
\end{aligned}
$$

Eliminating $V_{out} = (N/B)V_X$ gives $B I_x = (PB + QN)V_X = D(s)V_X$, so $Z_{in}(s) = B/D$. Expanding $D(s) = PB + QN$ explicitly:

$$
\begin{aligned}
PB &= s(C_X + C_F)\big[g_{m2} + s(C_Y + C_F)\big]\\
   &= s\,g_{m2}C_X + s\,g_{m2}C_F + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= -(g_{m2} + sC_F)(sC_F - g_{m1})\\
   &= g_{m1}g_{m2} + s\,g_{m1}C_F - s\,g_{m2}C_F - s^2 C_F^2.
\end{aligned}
$$

When $PB$ and $QN$ are added, both $\pm s^2 C_F^2$ and $\pm s\,g_{m2}C_F$ cancel identically. Defining $\Xi = C_X C_Y + C_X C_F + C_Y C_F$, we obtain

$$
D(s) = g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi.
$$

Therefore the input impedance is

$$
Z_{in}(s) = \frac{B(s)}{D(s)} = \frac{g_{m2} + s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi}.
$$

For the transfer function, substituting $I_x = (D/B)V_X$ and $V_X = (B/N)V_{out}$ into $V_{in} = V_X + R_S I_x$ gives $(B + R_S D)V_{out} = N V_{in}$. Expanding the denominator:

$$
\begin{aligned}
B(s) + R_S D(s) &= g_{m2} + s(C_Y + C_F) + R_S\big[g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi\big]\\
                &= g_{m2}(1 + g_{m1}R_S) + s\big[C_Y + g_{m2}R_S C_X + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi.
\end{aligned}
$$

Hence

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{g_{m2}(1 + g_{m1}R_S) + s\big[C_Y + g_{m2}R_S C_X + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

### Limiting checks

- DC limit ($s = 0$): Evaluating $Z_{in}(0)$ and $H(0)$ directly recovers $1/g_{m1}$ and $-g_{m1}/[g_{m2}(1 + g_{m1}R_S)]$.
- High-frequency limit ($s \to \infty$): $Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$, matching the purely capacitive network seen from X.
