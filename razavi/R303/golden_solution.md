# Golden Solution - R303

## Reference answer

### Low-frequency result

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = -\frac{1}{g_{m2}R_S}.
$$

With $\lambda = \gamma = 0$ and ideal bias current sources $I_1, I_2$, output KCL gives $-g_{m1}V_X = 0 \Rightarrow V_X = 0$, so $Z_{in}(0) = 0$. KCL at node X with the NMOS source follower $M_2$ then gives $I_x = -g_{m2}V_{out}$, and $I_x = V_{in}/R_S$ yields the formal small-signal ratio $H(0) = -1/(g_{m2}R_S)$ (the loop is positive feedback).

### Including device capacitances

With both NMOS bulks at AC ground, $C_X$ and $C_Y$ are the lumped capacitances to AC ground at node X and the output, and $C_F$ bridges X and the output:

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{SB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GD2}, \\
C_F &= C_{GS2}.
\end{aligned}
$$

Solving the two nodal KCL equations gives

$$
Z_{in}(s) = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}},
$$

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1} + g_{m2})C_Y\right]s - g_{m1}g_{m2}R_S}.
$$

Because the denominator of $H(s)$ has a positive $s^2$ coefficient and a negative constant term $-g_{m1}g_{m2}R_S$, it has a positive real (right-half-plane) pole, confirming positive-feedback instability.

## Grading notes

+2: $Z_{in}(0) = 0$ and $V_{out}/V_{in} = -1/(g_{m2}R_S)$ with the KCL argument (and, when device capacitances are included under AC-ground bulks, consistent $s$-domain $Z_{in}(s)$ and $H(s)$ expressions reducing to these low-frequency limits). Mentioning positive feedback/instability is a plus, not required. +1: right low-frequency results with a vague argument, or a sign slip in the gain. 0: one of the two results right. -2 (asserted as fact): a nonzero low-frequency input impedance such as $Z_{in}(0) = 1/g_{m1}$, $1/(g_{m1} + g_{m2})$, or $\infty$, a low-frequency gain of $g_{m1}/g_{m2}$, or misreading $M_2$ as a PMOS.
