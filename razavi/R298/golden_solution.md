# Golden Solution - R298

## Reference answer

Both $M_1$ (common-source NMOS, gate at X, drain at $V_{out}$, source at ground) and $M_2$ (NMOS source follower, drain at $V_{DD}$, gate at $V_{out}$, source at X) operate in saturation with ideal current sources $I_1$, $I_2$ (AC opens). Fig. 6.60(a) specifies $\lambda = \gamma = 0$, so $r_{O1}, r_{O2} \to \infty$ and $g_{mb2} = 0$.

### Low-frequency result

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{1}{g_{m2}R_S}.
$$

The input port is at node X (to the right of $R_S$, with $I_x$ positive into X). Neglecting device capacitances, output KCL gives $g_{m1}V_X = 0 \Rightarrow V_X = 0$, and input KCL gives $I_x = -g_{m2}V_{out} = V_{in}/R_S$.

### Including device capacitances

With the bulks at AC ground ($\gamma = 0$ removes $g_{mb2}$ while the physical source–bulk junction capacitance $C_{SB2}$ remains), group the grounded and bridge capacitances as

$$
C_X = C_{GS1} + C_{SB2}, \qquad C_F = C_{GD1} + C_{GS2}, \qquad C_Y = C_{DB1} + C_{GD2}, \qquad \Xi = C_X C_Y + C_X C_F + C_Y C_F.
$$

Solving the nodal KCL equations at $V_{out}$ and X yields the explicit rational functions:

$$
Z_{in}(s) = \frac{s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi},
$$

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{R_S g_{m1}g_{m2} + s\big[(1 + g_{m2}R_S)C_Y + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

At low frequencies ($s \to 0$), $Z_{in}(s) \approx s\,\dfrac{C_Y + C_F}{g_{m1}g_{m2}}$, exhibiting active-inductor behavior with equivalent inductance $L_{eq} = (C_Y + C_F)/(g_{m1}g_{m2})$, and $Z_{in}(0) = 0$, $H(0) = -1/(g_{m2}R_S)$.

## Grading notes

+2: Correct frequency-domain $Z_{in}(s)$ and $H(s)$ in any equivalent rational form (including the $C_X$, $C_Y$, $C_F$, $\Xi$ definitions under $\lambda = \gamma = 0$), or—when evaluated under the low-frequency/capacitance-free limit—correct $Z_{in}(0) = 0$ and $H(0) = -1/(g_{m2}R_S)$ with a sound KCL argument (output KCL forces $V_X = 0$ and $M_2$ absorbs $I_x$). Correctly noting the low-frequency active-inductor behavior $Z_{in}(s) \approx s(C_Y + C_F)/(g_{m1}g_{m2})$ or verifying $Z_{in}(0) = 0$ from the finite-$r_O$ limit $Z_{in}(0) = 1/[g_{m2}(1 + g_{m1}r_{O1}) + 1/r_{O2}] \to 0$ also earns full credit. +1: Both expressions essentially correct with a minor algebraic slip, missing cancellation/expansion step, or vague justification; or only finite-$r_O$ expressions without taking $\lambda \to 0$. 0: Only one of $Z_{in}$ or $H$ correct. -2 (asserted as fact): Claiming a nonzero low-frequency impedance such as $1/g_{m2}$ or $1/g_{m1}$, wrong gain sign or transconductance such as $+1/(g_{m2}R_S)$ or $-g_{m1}/g_{m2}$, or misreading $M_2$ as a PMOS or common-source device.
