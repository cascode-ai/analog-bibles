# Detailed solution - R024

**Approach:** Apply the diode-connected saturation law, then separate variables in the capacitor equation to obtain the two waveforms.

### Terminal voltages and current

The gate and drain share node $X$. With the source and body at ground potential, $V_{GS}=V_{DS}=V_X$ and $V_{TH}=0.7\,\mathrm V$. For $V_X>V_{TH}$, the overdrive is positive and $V_{DS}\ge V_{GS}-V_{TH}$, so use the saturation law. Define $\beta=\mu_n C_{ox}W/L$ in $\mathrm{A/V^2}$ and take $\lambda=0.1\,\mathrm{V^{-1}}$ from Table 2.1. The current arrow points from the capacitor into the drain, giving

$$C_1\frac{dV_X}{dt}=-I_X,\qquad I_X=\frac{\beta}{2}(V_X-0.7\,\mathrm V)^2(1+\lambda V_X).$$

### Integrate the capacitor equation

Let $u=V_X-0.7\,\mathrm V$ and $u_0=V_X(0)-0.7\,\mathrm V=2.3\,\mathrm V$. Then $I_X=\beta u^2(a+\lambda u)/2$. Separating variables with the initial condition gives

$$\frac{\beta t}{2C_1}=\int_{u(t)}^{u_0}\frac{dz}{z^2(a+\lambda z)},\qquad a=1+\lambda(0.7\,\mathrm V)=1.07.$$

The integral is positive for $0<u<u_0$. Partial fractions give an equation that can be solved for $u$ by bisection on this interval.

$$\frac{\beta t}{2C_1}=\frac{1}{a}\left(\frac1u-\frac1{u_0}\right)+\frac{\lambda}{a^2}\ln\!\left[\frac{u(a+\lambda u_0)}{u_0(a+\lambda u)}\right].$$

Use $T=2C_1/(\beta u_0)$ to plot time as $t/T$ because $C_1$ and $W/L$ are unspecified. Initially, $I_X/\beta=(2.3\,\mathrm V)^2(1.30)/2=3.4385\,\mathrm V^2$. At $t/T=1$, the left side of the integral equation is $1/u_0$. Solving gives $u\approx1.03632\,\mathrm V$, so $V_X\approx1.73632\,\mathrm V$ and $I_X/\beta\approx0.63022\,\mathrm V^2$.

### Waveform and late-time limit

The current is positive while $u>0$, so the capacitor voltage falls. The current also falls as $u$ decreases. The time integral diverges as $u$ tends to zero, and the channel stays saturated at all finite times. Near the limit, $a+\lambda u\to a$, so the leading term in the integral is $1/(au)$. Thus

$$V_X-0.7\,\mathrm V\sim\frac{2C_1}{\beta a t},\qquad I_X\sim\frac{2C_1^2}{\beta a t^2}.$$

In the $\lambda=0$ approximation, $u=u_0/(1+t/T)$ exactly and the current varies as $(1+t/T)^{-2}$. With the table value of $\lambda$, use the integral for the waveform and the same late-time powers shown above. Physical subthreshold conduction or leakage can continue the discharge below 0.7 V.

![Answer plot: voltage](/q/R024/solution-voltage.svg)

![Answer plot: current](/q/R024/solution-current.svg)
