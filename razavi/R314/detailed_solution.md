# Detailed solution - R314

### Reduce the circuit to the specified capacitance

Keep only the gate-to-source capacitor $C_{GS2}$ of $M_2$, between its gate G and its source node X (in the original [Fig. 1], this lower capacitor is mislabeled $C_{GD2}$; only the upper capacitor between G and drain node Y is $C_{GD2}$). The fixed bias $V_b$ is AC ground through $R_G$. With no input capacitances, $R_S$ carries no signal current and the gate of $M_1$ is at $V_{in}$. With $\lambda=\gamma=0$, the only incremental current drawn by $M_1$ at X is $g_{m1}V_{in}$.

<!-- diagram: diagram-01.cir -->

### Apply KCL and isolate the role of $R_G$

Set $V_{GS2}=V_G-V_X$. The channel supplies $g_{m2}V_{GS2}$ into X from the output. The capacitor supplies $sC_{GS2}V_{GS2}$ into X from G. Only the channel current leaves the output for X, so the two node equations are

$$
(g_{m2}+sC_{GS2})V_{GS2}=g_{m1}V_{in},\qquad
\frac{V_{out}}{R_D}=-g_{m2}V_{GS2}.
$$

Eliminate $V_{GS2}$ to obtain

$$
\frac{V_{out}}{V_{in}}=-\frac{g_{m1}g_{m2}R_D}{g_{m2}+sC_{GS2}},
\qquad s_p=-\frac{g_{m2}}{C_{GS2}} .
$$

At G, the capacitor current is supplied by $R_G$, hence $V_G=-sR_GC_{GS2}V_{GS2}$. Consequently
$$
V_X=-(1+sR_GC_{GS2})\frac{g_{m1}V_{in}}{g_{m2}+sC_{GS2}}.
$$

This factor changes the internal node voltage. The output depends only on $g_{m2}V_{GS2}$, so the pole and DC gain $-g_{m1}R_D$ are independent of $R_G$.
