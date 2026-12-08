# Detailed solution - R139

### DC nodes and operating regions

If the DC $V_{in}\le V_{TH}$ or $V_b\le V_{TH}$, the branch is off and the gain is zero. For conduction write $A=V_{in}-V_{TH}>0$, $x=V_X$, $y=V_{out}$, and $\beta_i=\mu_nC_{ox}(W/L)_i$.

Use $V_{DD}=3\ \mathrm V$, $V_{TH}=0.7\ \mathrm V$ and the given $\lambda=\gamma=0$. For positive overdrive $u$ and drain–source voltage $d$, use $I=\beta(ud-d^2/2)$ in triode and $I=\beta u^2/2$ in saturation. Apply $(u,d)=(A,x)$ and $(V_b-V_{TH}-x,\,y-x)$ to the two transistors. Solve equal currents and the resistor drop for $x$ and $y$. In conduction, $M_1$ is saturated if $x\ge A$ and $M_2$ is saturated if $y\ge V_b-V_{TH}$.

### Derive the small-signal gain

Let $i$ be the downward incremental current through both transistors, with small-signal node voltages $v_x$ and $v_{out}$. The device currents and the resistor drop give

$$i=g_{m1}v_{in}+g_{ds1}v_x
=g_{ds2}v_{out}-(g_{m2}+g_{ds2})v_x,\qquad v_{out}=-R_D i.$$

$$I_{D1}=I_{D2},\qquad y=V_{DD}-I_DR_D,\qquad
A_v=-R_D\frac{g_{m1}(g_{m2}+g_{ds2})}
{g_{m2}+g_{ds2}+g_{ds1}(1+R_Dg_{ds2})}.$$

Eliminating $v_x$ and $i$ yields the general gain. In saturation of $M_2$, $g_{ds2}=0$, so $A_v=-R_Dg_{m1}g_{m2}/(g_{m2}+g_{ds1})$. Let $\delta=V_b-V_{TH}$. Just after turn-on, $I_D\sim\beta_2\delta^2/2$ since $x=O(\delta^2)$. Then $g_{m1}=\beta_1x=O(\delta^2)$ and $g_{m2}=O(\delta)$, while $g_{ds1}$ tends to $\beta_1A$. The gain thus leaves zero at cubic order.

### Check whether saturation is reachable

Set $I_1=\beta_1 A^2/2$ and $Y=V_{DD}-I_1 R_D$. Reaching a plateau requires $Y>A$ and that $M_2$ be able to pass at least $I_1$ at $x=A$, $y=Y$, and $V_b=V_{DD}$. Once $M_1$ reaches saturation, $A_v=-\beta_1 A R_D$ regardless of the region of $M_2$. Equality at the sweep limit gives only the start of the plateau. If the condition fails, there is no saturation plateau in the sweep.

At the trial point $x=A$ with branch current $I_1$, the drain–source voltage of $M_2$ must be $d_2=Y-A$. If $d_2\ge\sqrt{2I_1/\beta_2}$, $M_2$ is saturated there. If $0<d_2<\sqrt{2I_1/\beta_2}$, invert its triode current law.

$$V_{b,\star}=V_{TH}+A+
\begin{cases}
\sqrt{2I_1/\beta_2}, & d_2\ge\sqrt{2I_1/\beta_2},\\
I_1/(\beta_2 d_2)+d_2/2, & 0<d_2<\sqrt{2I_1/\beta_2}.
\end{cases}$$

### Numerical checks and plot

The plotted examples use $V_{in}=1.2\ \mathrm V$ and $\beta_1=\beta_2=2\ \mathrm{mA/V^2}$. With $R_D=4\ \mathrm{k\Omega}$, $M_2$ is still saturated when $M_1$ reaches its boundary and the −4 V/V plateau starts at 1.700 V. With $R_D=9\ \mathrm{k\Omega}$, $M_2$ is in triode at the onset of the −9 V/V plateau at 1.825 V. With $R_D=11\ \mathrm{k\Omega}$, $M_1$ stays out of saturation throughout the sweep.

Here $I_1=0.250\ \mathrm{mA}$. For $R_D=9\ \mathrm{k\Omega}$, $Y=0.750\ \mathrm V$ and $d_2=0.250\ \mathrm V$, giving $V_{b,\star}=0.7+0.5+0.5+0.125=1.825\ \mathrm V$. For $R_D=11\ \mathrm{k\Omega}$, $Y=0.250\ \mathrm V<A=0.500\ \mathrm V$. At $V_b=3\ \mathrm V$, for example, $x\approx0.371\ \mathrm V$, confirming that $M_1$ is still in triode.

![Signed cascode gain versus Vb](/q/R139/solution-01.svg)
