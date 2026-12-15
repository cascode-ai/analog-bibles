# Golden Solution - R302

## Reference answer

### Low-frequency result

$$
Z_{in}(0) = \infty, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{g_{m1}}{g_{m2}}.
$$

With $\lambda = \gamma = 0$ and ideal bias current sources $I_1, I_2$, both transistors connect only node X and the output. KCL at the output forces $-g_{m1}V_X + g_{m2}V_{out} = 0$, and the same two currents cancel at X, so $I_x = 0$, $Z_{in}(0) = \infty$, and $V_X = V_{in}$.

### Including device capacitances

With the NMOS ($M_1$) bulk ($p$-substrate) tied to ground and the PMOS ($M_2$) bulk ($n$-well) tied to $V_{DD}$, both bulks are at AC ground. The lumped capacitances to AC ground at node X and the output node are

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{GD2} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2} + C_{SB2},
\end{aligned}
$$

with no direct bridging capacitance between X and $V_{out}$. Solving the two node equations yields

$$
Z_{in}(s) = \frac{g_{m2} + sC_Y}{s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]},
$$

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1}}{R_S C_X C_Y s^2 + \left[C_Y + R_S(g_{m1}C_Y + g_{m2}C_X)\right]s + g_{m2}}.
$$

## Grading notes

+2: $Z_{in}(0) = \infty$ and $V_{out}/V_{in} = +g_{m1}/g_{m2}$ (positive) with the KCL argument (and, when high-frequency device capacitances are evaluated with the NMOS bulk tied to ground and the PMOS bulk tied to $V_{DD}$, consistent $Z_{in}(s)$ and $H(s)$ expressions reducing to these low-frequency limits as $s \to 0$). +1: both low-frequency results right with a weak justification, or the gain sign slipped. 0: one of the two right. -2 (asserted as fact): a finite low-frequency $Z_{in}$ such as $1/(g_{m1} + g_{m2})$ or $1/g_{m1}$, a low-frequency gain depending on $R_S$, or a negative gain from misreading $M_2$ as a common-source device.
