# Golden Solution - R314

## Reference answer

$$
\frac{V_{out}}{V_{in}}=-\frac{g_{m1}g_{m2}R_D}{g_{m2}+sC_{GS2}},
\qquad s_p=-\frac{g_{m2}}{C_{GS2}} .
$$

The retained capacitor $C_{GS2}$ runs from the gate of $M_2$ to its source X (mislabeled $C_{GD2}$ in the original figure; only the upper gate-to-Y capacitor is $C_{GD2}$). With $V_{GS2}=V_G-V_X$, the currents supplying X are $g_{m2}V_{GS2}$ through the channel and $sC_{GS2}V_{GS2}$ through the capacitor. KCL at X and at the output gives

$$
(g_{m2}+sC_{GS2})V_{GS2}=g_{m1}V_{in},\qquad
\frac{V_{out}}{R_D}=-g_{m2}V_{GS2}.
$$

$R_G$ sets the gate voltage required by the capacitor current. It does not change the division between those two currents.

## Grading notes

+2: $V_{out}/V_{in} = -g_{m1}R_D/(1 + sC_{GS2}/g_{m2})$ with the observation that $R_G$ drops out (current division between $g_{m2}$ and $C_{GS2}s$ is independent of $R_G$). +1: correct result derived but $R_G$'s absence not commented on, or a sign slip. 0: correct node equations with an algebra slip leading to a spurious $R_G$ term. -2 (asserted as fact): a pole depending on $R_G$ (e.g., $1/[(R_G + 1/g_{m2})C_{GS2}]$), a zero from $R_G$, or a low-frequency gain other than $-g_{m1}R_D$.
