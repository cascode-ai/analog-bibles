# Golden Solution - R299

## Reference answer

Both $M_1$ (common-source NMOS, gate at X, drain at $V_{out}$, source at ground) and $M_2$ (common-source PMOS, source at $V_{DD}$, gate at $V_{out}$, drain at X) operate in saturation with ideal current sources $I_1$, $I_2$ (AC opens). Fig. 6.60(b) specifies $\lambda \ne 0$, so finite output resistances $r_{O1}$ and $r_{O2}$ are retained; both sources are at AC ground, so body effect does not enter ($g_{mb1} = g_{mb2} = 0$).

### Low-frequency result

$$
Z_{in}(0) = \frac{r_{O2}}{1 - g_{m1}r_{O1}g_{m2}r_{O2}}, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = \frac{-g_{m1}r_{O1}r_{O2}}{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}.
$$

The two inverting common-source stages form a positive-feedback loop ($V_{out} = -g_{m1}r_{O1}V_X$ and $I_x = V_X/r_{O2} + g_{m2}V_{out}$). When $g_{m1}r_{O1}g_{m2}r_{O2} > 1$, the low-frequency input resistance is negative; at large loop gain $Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$.

### Including device capacitances

With the bulks at AC ground, group the grounded and bridge capacitances as

$$
C_X = C_{GS1} + C_{DB2}, \qquad C_F = C_{GD1} + C_{GD2}, \qquad C_Y = C_{DB1} + C_{GS2}, \qquad \Xi = C_X C_Y + C_X C_F + C_Y C_F.
$$

Solving the nodal KCL equations at $V_{out}$ and X and canceling $\pm s^2 C_F^2$ yields the explicit rational functions:

$$
Z_{in}(s) = \frac{\dfrac{1}{r_{O1}} + s(C_Y + C_F)}{\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\dfrac{C_X + C_F}{r_{O1}} + \dfrac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi},
$$

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{\left[\dfrac{1}{r_{O1}} + R_S\!\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \dfrac{R_S}{r_{O2}}\right) + R_S\!\left(\dfrac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi}.
$$

If $r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2}) < 0$, the constant term of the transfer denominator is negative while the $s^2$ coefficient $R_S\Xi$ is positive, so the small-signal model has a right-half-plane (positive real) pole.

## Grading notes

+2: Correct frequency-domain $Z_{in}(s)$ and $H(s)$ in any equivalent rational form (including the $C_X$, $C_Y$, $C_F$, $\Xi$ definitions with finite $r_{O1}, r_{O2}$), or—when evaluated under the low-frequency limit—correct $Z_{in}(0) = r_{O2}/(1 - g_{m1}r_{O1}g_{m2}r_{O2})$ and $H(0) = -g_{m1}r_{O1}r_{O2}/[r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})]$ in any equivalent form. Noting the large-loop-gain limit $Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$, positive feedback, or the RHP-pole instability criterion $r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2}) < 0$ is a plus; discussing $L = g_{m1}r_{O1}g_{m2}r_{O2} < 1$ or $L = 1$ from the exact formula is valid. +1: Correct $Z_{in}$ and a transfer function with a minor sign/algebraic slip, missing cancellation/expansion step, or both expressions correct with an incorrect remark. 0: Only one of $Z_{in}$ or $H$ correct. -2 (asserted as fact): Claiming a positive impedance such as $1/g_{m2}$ or $r_{O2}$ as the general result, treating $M_2$ as an NMOS follower or a plain current source, or ignoring $\lambda$ and claiming $Z_{in} = 0$.
