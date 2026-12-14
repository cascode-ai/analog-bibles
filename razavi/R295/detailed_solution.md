# Detailed solution - R295

### Trace the test current

The port is at the source. Drive it with $V_S$ and take $I_x$ positive into the source. The bulk is grounded, so $v_{bs}=-V_S$. In the small-signal circuit the ideal $I_1$ is open, and $\lambda=0$ means there is no channel output conductance.

<!-- diagram: diagram-01.cir -->

The controlled current from drain to source is $g_m(V_G-V_S)-g_{mb}V_S$. The source-node equation sets this equal to $-I_x$. The drain current can return to ground only through the drain-to-gate capacitor $C_1$ followed by the gate-to-ground capacitor $C_2$. The gate draws no current, so each carries $I_x$ in that direction. Thus

$$
V_G=\frac{I_x}{sC_2},\qquad V_D-V_G=\frac{I_x}{sC_1}.
$$

### Solve for the port voltage

Rearrange the source-node equation as $(g_m+g_{mb})V_S=I_x+g_mV_G$. Substitute the gate voltage and divide by $I_x$.

$$
Z_{in}=\frac{1}{g_m+g_{mb}}\left(1+\frac{g_m}{sC_2}\right).
$$

$C_1$ sets the drain-to-gate drop. Only the gate voltage and the source voltage control channel current, so $C_1$ cancels from the port result. The impedance is a series resistance $1/(g_m+g_{mb})$ and a capacitance $C_2(1+g_{mb}/g_m)$. The body-effect-free limit $g_{mb}=0$ gives a resistance $1/g_m$ in series with $C_2$.
