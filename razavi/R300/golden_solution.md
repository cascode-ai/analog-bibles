# Golden Solution - R300

## Reference answer

Both $M_1$ (common-source NMOS, gate at X, drain at $V_{out}$, source at ground) and $M_2$ (common-gate PMOS, source at $V_{out}$, gate at fixed bias $V_b$, drain at X) operate in saturation with ideal current sources $I_1$, $I_2$ (AC opens). Fig. 6.60(c) specifies $\lambda = \gamma = 0$, so $r_{O1}, r_{O2} \to \infty$ and $g_{mb2} = 0$.

### Low-frequency result

$$
Z_{in}(0) = \frac{1}{g_{m1}}, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{g_{m1}}{g_{m2}(1 + g_{m1}R_S)}.
$$

With $V_b$ at AC ground and $\gamma = 0$, the common-gate PMOS $M_2$ carries $g_{m2}V_{out}$ from $V_{out}$ to X. Output and input KCL give $g_{m1}V_X = -g_{m2}V_{out} = I_x$, so $Z_{in}(0) = 1/g_{m1}$ and $V_X = V_{in}/(1 + g_{m1}R_S)$.

### Including device capacitances

With the bulks at AC ground ($\gamma = 0$ removes $g_{mb2}$ while the physical source–bulk junction capacitance $C_{SB2}$ between $V_{out}$ and $V_{DD}$ remains), group the grounded and bridge capacitances as

$$
C_X = C_{GS1} + C_{DB2} + C_{GD2}, \qquad C_F = C_{GD1}, \qquad C_Y = C_{DB1} + C_{SB2} + C_{GS2}, \qquad \Xi = C_X C_Y + C_X C_F + C_Y C_F.
$$

Solving the nodal KCL equations at $V_{out}$ and X and canceling $\pm s^2 C_F^2$ and $\pm s\,g_{m2}C_F$ yields the explicit rational functions:

$$
Z_{in}(s) = \frac{g_{m2} + s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi},
$$

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{g_{m2}(1 + g_{m1}R_S) + s\big[C_Y + g_{m2}R_S C_X + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

Setting $s = 0$ recovers $Z_{in}(0) = 1/g_{m1}$ and $H(0) = -g_{m1}/[g_{m2}(1 + g_{m1}R_S)]$.

## Grading notes

+2: Correct frequency-domain $Z_{in}(s)$ and $H(s)$ in any equivalent rational form (including the $C_X$, $C_Y$, $C_F$, $\Xi$ definitions under $\lambda = \gamma = 0$), or—when evaluated under the low-frequency/capacitance-free limit—correct $Z_{in}(0) = 1/g_{m1}$ and $H(0) = -g_{m1}/[g_{m2}(1 + g_{m1}R_S)]$ with a sound KCL argument. +1: Both expressions essentially correct with a minor algebraic slip, missing cancellation/expansion step, or an unexplained step. 0: Only one of $Z_{in}$ or $H$ correct, including a correct $Z_{in}$ with a gain of the wrong sign (e.g., $+g_{m1}/[g_{m2}(1 + g_{m1}R_S)]$ from reversing $M_2$'s current direction). -2 (asserted as fact): Claiming $Z_{in}(0) = 1/g_{m2}$, $0$, or $\infty$, misreading $M_2$ as a diode or as an NMOS follower, or claiming a gain of $-g_{m1}/g_{m2}$ independent of $R_S$.
