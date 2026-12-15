# Golden Solution - R301

## Reference answer

### Low-frequency result

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{1}{g_{m2}R_S}.
$$

With $\lambda = \gamma = 0$ and ideal bias current sources $I_1, I_2$, output KCL gives $-g_{m1}V_X = 0 \Rightarrow V_X = 0$, so $Z_{in}(0) = 0$. KCL at node X then gives $I_x = g_{m2}V_{out}$, and $I_x = V_{in}/R_S$ yields $H(0) = +1/(g_{m2}R_S)$.

### Including device capacitances

With the transistor bulks at AC ground ($p$-substrate to ground, $n$-well to $V_{DD}$), $C_X$ and $C_Y$ are the lumped capacitances to AC ground at node X and the output, and $C_F$ bridges X and the output:

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2}, \\
C_F &= C_{GD2}.
\end{aligned}
$$

Solving the two nodal KCL equations gives

$$
Z_{in}(s) = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}},
$$

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1}C_Y + g_{m2}C_F)\right]s + g_{m1}g_{m2}R_S}.
$$

## Grading notes

+2: $Z_{in}(0) = 0$ and $V_{out}/V_{in} = +1/(g_{m2}R_S)$ with the correct KCL argument (and, when device capacitances are included under AC-ground bulks, consistent $s$-domain $Z_{in}(s)$ and $H(s)$ expressions reducing to these low-frequency limits). +1: correct low-frequency magnitudes with a sign slip, or correct results with a vague justification. 0: one of the two results right. -2 (asserted as fact): a nonzero low-frequency input impedance such as $Z_{in}(0) = 1/g_{m1}$ (as for an isolated CG stage), a low-frequency gain such as $g_{m1}/g_{m2}$, or misreading $M_2$ as an NMOS follower.
