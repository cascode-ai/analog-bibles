# Detailed solution - R020

**Approach:** Solve source-node KCL and the body-effect law together. The plotted output is the differential gate–source voltage, not source voltage to ground.

### Model and current balance

The gate and drain are at $V_{DD}=3\,\mathrm V$, and the dashed connection drives the body with $x=V_{in}$. Let $y=V_{out}=V_{GS}=V_{DS}$, $V_S=3\,\mathrm V-y$ and $b=V_{SB}=3\,\mathrm V-y-x$. Define $\beta=\mu_nC_{ox}(W/L)$ and the constant $C=2I_1/\beta$ (in $\mathrm{V^2}$). Neglect gate current and reverse junction leakage.

The source KCL is $I_D+I_{BS}=I_1$, with $I_{BS}$ positive from body to source. For $b\ge0$, $I_{BS}$ is negligible, and the conducting diode-connected NMOS is saturated. With $\lambda=0.1\,\mathrm{V^{-1}}$,

$$I_1=\frac{\beta}{2}[y-V_{TH}(b)]^2(1+\lambda y),\qquad
V_{TH}(b)=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})[\sqrt{0.9\,\mathrm V+b}-\sqrt{0.9\,\mathrm V}].$$

Select the positive-overdrive root:

$$u=y-V_{TH}(b)=\sqrt{\frac{C}{1+\lambda y}}>0.$$

Thus $\sqrt C$ is a fixed bias parameter; the actual overdrive $u$ varies with output. Every solution also requires current-sink compliance at $V_S=3\,\mathrm V-y$, whose minimum voltage is not specified.

### Derivative and zero body bias

Let $\eta=dV_{TH}/db=\gamma/(2\sqrt{0.9\,\mathrm V+b})$. Differentiate $y=V_{TH}(3\,\mathrm V-y-x)+u(y)$:

$$u_y=-\frac{\lambda u}{2(1+\lambda y)},\qquad
\frac{dy}{dx}=-\frac{\eta}{1+\eta+\lambda u/[2(1+\lambda y)]}.$$

The curve falls as input increases. Since $b$ decreases, $\eta$ increases; on this branch the slope becomes more negative. At zero body bias, solve

$$(y_0-0.7\,\mathrm V)^2(1+\lambda y_0)=C,\quad y_0>0.7\,\mathrm V,\qquad x_0=3\,\mathrm V-y_0.$$

The zero-bias point lies in the sweep only if $y_0\le3\,\mathrm V$, equivalently $C\le6.877\,\mathrm{V^2}$, before considering compliance.

### Example and model boundary

Keep the original bias ratio $C=0.04\,\mathrm{V^2}$, rather than a constant 0.2 V overdrive. Numerical roots give:

| $x$ (V) | $y$ (V) | $dy/dx$ (V/V) |
|---|---|---|
| 0 | 1.20131 | −0.11958 |
| 1 | 1.07164 | −0.14162 |
| 2.10836 | 0.89164 | −0.19035 |

For example, at zero bias, $(0.89164-0.7)^2(1+0.1\times0.89164)\,\mathrm{V^2}\approx0.04\,\mathrm{V^2}$. The figure samples the implicit equation only through this point.

![Gate–source output versus bulk input](/q/R020/solution-r020.svg)

For $x>x_0$ the connected branch forward biases the source–body junction. Once $I_{BS}$ matters, $I_D=I_1-I_{BS}$ and the equation with constant channel current no longer applies. The drain–body junction remains non-forward-biased because $x\le3\,\mathrm V$. Junction parameters and current-source compliance are missing, so the shaded region is not quantitatively predicted. If the junction supplies nearly all $I_1$ at approximately fixed forward drop $V_F$, then conditionally $y\approx3\,\mathrm V-x+V_F$, with slope near −1; neither its onset nor $V_F$ follows from the supplied data.
