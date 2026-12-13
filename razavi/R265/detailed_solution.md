# Detailed solution - R265

### Initial condition and KCL

In Fig. 5.59(d), X is the junction of $R_1$, the gate and drain of $M_2$, and the gate of $M_1$. Y is the drain of $M_1$. Both sources are grounded. Use the square-law model with $V_{DD}>V_T$, $V_T=0.7\,\mathrm V$, $\beta=\mu_n C_{\rm ox}(W/L)$, and $\lambda\approx0$.

The initial capacitor voltage is $v_C(0)=V_0>0$, with $v_C=V_Y-V_X$. Since the $M_1$ current leaves Y through its drain, KCL at Y and X gives

$$
C_1\frac{d(V_Y-V_X)}{dt}=-I_{D1},\qquad
\frac{V_{DD}-V_X}{R_1}=I_{D1}+I_{D2}.
$$

The circuit fixes the two $0^+$ values from these equations and the initial capacitor voltage. The voltages at $0^-$ depend on how the capacitor was precharged, so a jump in either node cannot be inferred.

### Saturation and the end of the ramp

At $0^+$, $V_Y=V_X+V_0>V_X-V_T$, so $M_1$ is saturated. Both devices have the same overdrive and current. Let $V_{X1}$ be the starting value with both currents, and $V_{X0}$ the equilibrium with only $M_2$ drawing current. The load lines are

$$
\frac{V_{DD}-V_{X1}}{R_1}=\beta(V_{X1}-V_T)^2,\qquad
\frac{V_{DD}-V_{X0}}{R_1}=\frac{\beta}{2}(V_{X0}-V_T)^2.
$$

Use the conducting roots above $V_T$, which satisfy $V_{X1}<V_{X0}$. With $I_1=\beta(V_{X1}-V_T)^2/2$ constant, integrate the capacitor equation. The time $t_1$ follows by setting $V_Y=V_{X1}-V_T$:

$$
V_X=V_{X1},\qquad V_Y=V_{X1}+V_0-\frac{I_1}{C_1}t,\qquad
t_1=\frac{C_1(V_0+V_T)}{I_1}.
$$

### Triode, continuity and the final approach

For $0<V_Y<u=V_X-V_T$, use $I_{D1}=\beta(uV_Y-V_Y^2/2)$ and $I_{D2}=\beta u^2/2$. At any given $V_Y$, solve $(V_{DD}-V_X)/R_1=I_{D1}+I_{D2}$ for the conducting root $V_X$. Differentiating that equation with respect to $V_Y$ and substituting in the capacitor equation gives

$$
\frac{dV_X}{dV_Y}=-\frac{\beta(u-V_Y)}{1/R_1+\beta(u+V_Y)},\qquad
\frac{dV_Y}{dt}=-\frac{I_{D1}}{C_1(1-dV_X/dV_Y)}.
$$

At the boundary $V_Y=u$, $dV_X/dV_Y=0$ and $I_{D1}=I_1$. This gives the same slopes, $dV_X/dt=0$ and $dV_Y/dt=-I_1/C_1$, as on the saturation side. In triode, $dV_X/dV_Y<0$ and $dV_Y/dt<0$, so $V_X$ rises while $M_1$ still carries current. In the limit, $V_Y\to0$, $V_X\to V_{X0}$, and $v_C\to-V_{X0}$.

Near the limit, $g_{m0}=\beta(V_{X0}-V_T)$, $I_{D1}\approx g_{m0}V_Y$, and $dV_X/dV_Y\to-g_{m0}/(1/R_1+g_{m0})$. Substituting into the differential equation gives an exponential tail with

$$
\tau_f=C_1\left(\frac{1}{g_{m0}}+\frac{1}{1/R_1+g_{m0}}\right).
$$

The approximation $\tau_f\approx 2C_1/g_{m0}$ requires $g_{m0}R_1\gg1$.

### Example

Use $V_{DD}=3\,\mathrm V$, $R_1=10\,\mathrm{k\Omega}$, $C_1=10\,\mathrm{pF}$, $V_0=1.00\,\mathrm V$, and $\beta=2.68\,\mathrm{mA/V^2}$. For $u_1=V_{X1}-V_T$, the first load line becomes $2.3\,\mathrm V=u_1+(26.8\,\mathrm{V^{-1}})u_1^2$. Its conducting root is $0.27489\,\mathrm V$, so $V_{X1}=0.97489\,\mathrm V$ and $I_1=101.26\,\mu\mathrm A$. Thus $V_Y(0^+)=1.97489\,\mathrm V$ and the slope is $-10.13\,\mathrm{V/\mu s}$. The ramp ends at $t_1=167.89\,\mathrm{ns}$ and $V_Y=0.27489\,\mathrm V$.

Solving the one-current load line gives $V_{X0}=1.07866\,\mathrm V$ and $\tau_f=18.82\,\mathrm{ns}$. Integrating the triode equation to $200\,\mathrm{ns}$ gives $(V_X,V_Y)=(1.02888,0.06577)\,\mathrm V$.

![Time plots of Vₓ and Vᵧ starting at 0⁺](/q/R265/solution-waveforms.svg)
