# Detailed solution - R298

### Identify the input port and transistor connections

The input impedance $Z_{in}$ is measured looking into node X, to the right of $R_S$. Take $I_x$ positive into that port. With the signal generator attached, $V_{in} = V_X + R_S I_x$.

Both transistors operate in saturation. $M_1$ is a common-source NMOS with gate at X, drain at the output ($V_{out}$), and source at ground. $M_2$ is an NMOS source follower with gate at $V_{out}$, source at X, and drain at $V_{DD}$ (AC ground). The ideal current sources $I_1$ and $I_2$ are AC opens. Fig. 6.60(a) explicitly marks $\lambda = \gamma = 0$, so $r_{O1}, r_{O2} \to \infty$ and $g_{mb2} = 0$.

<!-- diagram: diagram-01.cir -->

The small-signal diagram above shows the low-frequency (capacitance-free) core; the device capacitances $C_X$, $C_Y$, and $C_F$ are added in parallel with the corresponding nodes in the frequency-response step below.

### Low-frequency current balances

At $s = 0$, the output node has zero conductance to ground and no gate current into $M_2$, so output KCL gives $g_{m1}V_X = 0 \Rightarrow V_X = 0$. At node X, $M_2$ injects $g_{m2}(V_{out} - V_X)$ into X, so the current leaving X through $M_2$ balances $I_x$:

$$
I_x = g_{m2}(V_X - V_{out}) = -g_{m2}V_{out}.
$$

Substituting $V_X = 0$ into $V_{in} = V_X + R_S I_x$ yields $I_x = V_{in}/R_S$, and therefore

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{1}{g_{m2}R_S}.
$$

As a check via finite output resistance, temporarily restoring $r_{O1}$ and $r_{O2}$ (still with $\gamma = 0$) gives $V_{out} = -g_{m1}r_{O1}V_X$ and $Z_{in}^{-1}(0) = 1/r_{O2} + g_{m2}(1 + g_{m1}r_{O1})$. Taking $r_{O1}, r_{O2} \to \infty$ recovers $Z_{in}(0) = 0$ and $H(0) = -1/(g_{m2}R_S)$.

### Include the transistor capacitances

Take the substrates at AC ground. Because Fig. 6.60(a) sets $\gamma = 0$, the body transconductance $g_{mb2}$ is zero, while the physical source–bulk junction capacitance $C_{SB2}$ still connects node X to AC ground. In saturation ($C_{GB}$ neglected), the capacitances partition into grounded shunts $C_X$, $C_Y$ and a floating bridge $C_F$ between X and $V_{out}$:

$$
C_X = C_{GS1} + C_{SB2}, \qquad C_F = C_{GD1} + C_{GS2}, \qquad C_Y = C_{DB1} + C_{GD2}.
$$

The shunt currents to AC ground are $sC_X V_X$ and $sC_Y V_{out}$, and the bridge draws $sC_F(V_X - V_{out})$ from X (and the opposite current from $V_{out}$). Adding these to KCL at the output and at X gives:

- Output node ($V_{out}$): $g_{m1}V_X + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0$, which rearranges to $B V_{out} = N V_X$.
- Input node (X): $I_x = g_{m2}(V_X - V_{out}) + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$.

Here the four intermediate polynomials are

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= s(C_Y + C_F),\\
P &= g_{m2} + s(C_X + C_F), & Q &= -(g_{m2} + sC_F).
\end{aligned}
$$

Eliminating $V_{out} = (N/B)V_X$ in $I_x = P V_X + Q V_{out}$ gives $B I_x = (PB + QN)V_X = D(s)V_X$, so $Z_{in}(s) = B/D$. Expanding $D(s) = PB + QN$ explicitly:

$$
\begin{aligned}
PB &= \big[g_{m2} + s(C_X + C_F)\big]\,s(C_Y + C_F)\\
   &= s\,g_{m2}C_Y + s\,g_{m2}C_F + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= -(g_{m2} + sC_F)(sC_F - g_{m1})\\
   &= g_{m1}g_{m2} + s\,g_{m1}C_F - s\,g_{m2}C_F - s^2 C_F^2.
\end{aligned}
$$

When $PB$ and $QN$ are added, both $\pm s^2 C_F^2$ and $\pm s\,g_{m2}C_F$ cancel identically. Defining $\Xi = C_X C_Y + C_X C_F + C_Y C_F$, we obtain

$$
D(s) = g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi.
$$

Hence the input impedance is

$$
Z_{in}(s) = \frac{B(s)}{D(s)} = \frac{s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi}.
$$

For the transfer function, substituting $I_x = (D/B)V_X$ and $V_X = (B/N)V_{out}$ into $V_{in} = V_X + R_S I_x$ yields $(B + R_S D)V_{out} = N V_{in}$. Expanding the denominator:

$$
\begin{aligned}
B(s) + R_S D(s) &= s(C_Y + C_F) + R_S\big[g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi\big]\\
                &= R_S g_{m1}g_{m2} + s\big[(1 + g_{m2}R_S)C_Y + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi.
\end{aligned}
$$

Therefore

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{R_S g_{m1}g_{m2} + s\big[(1 + g_{m2}R_S)C_Y + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

### Physical interpretation and limiting checks

- Low-frequency active-inductor behavior: For small $|s|$, the constant term $g_{m1}g_{m2}$ dominates $D(s)$, so $Z_{in}(s) \approx s\,\dfrac{C_Y + C_F}{g_{m1}g_{m2}}$. The feedback loop turns the output capacitance $C_Y + C_F$ into an equivalent input inductance $L_{eq} = (C_Y + C_F)/(g_{m1}g_{m2})$, approaching $Z_{in}(0) = 0$ at DC while $H(0) = -1/(g_{m2}R_S)$.
- High-frequency limit ($s \to \infty$): The $s^2\Xi$ term dominates $D(s)$, giving $Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$, which is exactly $C_X$ in parallel with the series combination of $C_F$ and $C_Y$.
