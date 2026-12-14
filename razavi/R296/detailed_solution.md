# Detailed solution - R296

### Identify the node resistances

Let A be the gate of $M_1$, X its drain and the gate of $M_2$, and Y the drain of $M_2$ (the output node, with voltage $V_Y=V_{out}$ as labeled in the equivalent circuit below). Both NMOS sources and bulks are at AC ground, and the ideal current sources are open in the small-signal circuit. Opening the capacitors and setting the input drive to zero gives the node resistances $R_S$, $r_{O1}$ and $r_{O2}$. Each stage has a low-frequency gain of $-K_i$, where $K_i=g_{mi}r_{Oi}$.

<!-- diagram: diagram-01.cir -->

### Estimate one pole per node

The current from either end of a bridging capacitor equals $sC$ times the voltage difference. For a voltage ratio $A_v=V_2/V_1$, the corresponding grounded capacitances are $(1-A_v)C$ and $(1-1/A_v)C$. Use $A_v=-K_i$ for $C_{GDi}$. Add each node's grounded capacitances and multiply by its resistance to form the time constants:

$$
\begin{aligned}
\tau_A&=R_S[C_{GS1}+(1+K_1)C_{GD1}],\\
\tau_X&=r_{O1}[C_{DB1}+C_{GS2}+(1+1/K_1)C_{GD1}+(1+K_2)C_{GD2}],\\
\tau_Y&=r_{O2}[C_{DB2}+(1+1/K_2)C_{GD2}].
\end{aligned}
$$

The associated pole estimates are the negatives of the reciprocals. In particular, $C_{GS1}$ is already grounded and contributes directly to $\tau_A$. If $K_2\gg1$, the factor $1+1/K_2$ at Y is approximately one.

### Check the coupled poles

Keeping both feedback capacitors as branches gives the KCL system below, with rows ordered A, X and Y (node voltages $V_A$, $V_X$, and $V_Y=V_{out}$) and currents summed leaving each node.

$$
\begin{bmatrix}
P_A & -sC_{GD1} & 0\\
g_{m1}-sC_{GD1} & P_X & -sC_{GD2}\\
0 & g_{m2}-sC_{GD2} & P_Y
\end{bmatrix}
\begin{bmatrix}V_A\\ V_X\\ V_{out}\end{bmatrix}
=\begin{bmatrix}V_{in}/R_S\\0\\0\end{bmatrix}.
$$

$$
\begin{aligned}
P_A&=1/R_S+s(C_{GS1}+C_{GD1}),\\
P_X&=1/r_{O1}+s(C_{DB1}+C_{GS2}+C_{GD1}+C_{GD2}),\\
P_Y&=1/r_{O2}+s(C_{DB2}+C_{GD2}).
\end{aligned}
$$

Expansion of the determinant gives the characteristic cubic:

$$
D(s)=P_AP_XP_Y
+sC_{GD1}(g_{m1}-sC_{GD1})P_Y
+sC_{GD2}(g_{m2}-sC_{GD2})P_A .
$$

The three roots give the coupled poles of this model. The transfer numerator is $(g_{m1}-sC_{GD1})(g_{m2}-sC_{GD2})/R_S$, so positive device parameters put its two zeros on the positive real axis. There is no generic pole cancellation. The exact equations preserve both feedthrough terms. They can be used when the Miller estimates are close or when coupling between stages shifts the higher poles substantially.
