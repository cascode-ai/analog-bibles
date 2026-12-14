# Detailed solution - R287

### Circuit and instantaneous jump

Measure voltages relative to their initial values. The ideal input source steps node X by $\Delta V>0$. The amplifier is modelled by a controlled source $-AV_X$ ($A>0$) in series with $R_{out}>0$ to node Y. $C_F$ connects X to Y. The load $C_L$ connects Y to ground.

<!-- diagram: diagram-01.cir -->

The signed sum of the capacitor currents leaving Y equals the resistor current entering Y:

$$
C_F\frac{d(V_Y-V_X)}{dt}+C_L\frac{dV_Y}{dt}
=\frac{-AV_X-V_Y}{R_{out}} .
$$

Integrate across the input step from $0^-$ to $0^+$. The integral of the finite resistor current vanishes. Calling the change in Y $\Delta V_Y$, the capacitive terms give $C_F(\Delta V_Y-\Delta V)+C_L\Delta V_Y=0$, so $V_Y(0^+)=\Delta V\,\frac{C_F}{C_F+C_L}$. Each capacitor voltage changes. Equal and opposite charge changes on the two plates attached to Y leave the sum unchanged.

### Decay and the zero

For $t>0$, X is held at $\Delta V$. The same current balance becomes $\tau\,dV_Y/dt+V_Y=-A\Delta V$, with $\tau=R_{out}(C_F+C_L)$. Its solution is

$$
V_Y(t)=-A\Delta V+[V_Y(0^+)+A\Delta V]e^{-t/\tau}.
$$

The capacitor voltages change as the amplifier sinks current through $R_{out}$. The exponential coefficient is positive, so Y decreases from its initial positive value to $-A\Delta V$.

With zero initial changes, the Laplace-domain equation gives

$$
H(s)=\frac{V_Y(s)}{V_X(s)}
=\frac{sR_{out}C_F-A}{1+sR_{out}(C_F+C_L)}.
$$

At low frequency $H(0)=-A$, and at high frequency $H(s)\to \frac{C_F}{C_F+C_L}$. At $s_z=+A/(R_{out}C_F)$ the feedthrough current cancels the inverting contribution. This right-half-plane zero accounts for the initial motion opposite to the final change. The load changes the jump and the pole through the denominator.
