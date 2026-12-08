# Detailed solution - R135

### DC operating point

Hold the on-state DC input $V_{in}$ fixed. Write $A=V_{in}-0.7\ \mathrm V$, $w=2.2\ \mathrm V-V_b$, and $x=V_{out}$. The positive drain–source voltage magnitudes are $x$ and $3\ \mathrm V-x$, and $\beta_i=\mu_iC_{ox}(W/L)_i$. For either on device with overdrive $u$ and drain–source magnitude $d$, use

$$I_0=\begin{cases}\beta(ud-d^2/2),&0\le d<u,\\
\beta u^2/2,&d\ge u,\end{cases}\qquad I_D=I_0(1+\lambda d).$$

$$g_m=(1+\lambda d)\frac{\partial I_0}{\partial u},\qquad
g_{ds}=(1+\lambda d)\frac{\partial I_0}{\partial d}+\lambda I_0.$$

Use $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$ from Table 2.1. Both source–bulk biases are fixed. For each $V_b<2.2\ \mathrm V$, solve $I_{D1}(A,x)=I_{D2}(w,3\ \mathrm V-x)$ on $0\le x\le3\ \mathrm V$. Raising $V_b$ reduces PMOS current at fixed $x$, so the balance point moves to lower $x$.

### Local gain and operating regions

The supply and $V_b$ are at AC ground. With the signal applied to the gate of $M_1$, output KCL gives $g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_{out}=0$, hence $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$. The two expressions for $I_0$ and their first derivatives agree at $d=u$, so the gain is continuous and its slope can change. The boundaries are $x=A$ for $M_1$ and $x=V_b+0.8\ \mathrm V$ for $M_2$.

$M_1$ saturated and $M_2$ in triode → both in triode → $M_1$ in triode and $M_2$ saturated → $M_2$ off. In the first interval the triode conductance of $M_2$ falls as the load weakens and gain magnitude rises. In the interval with both devices in triode, the triode term of $g_{ds1}$ grows from zero and $g_{m1}=\beta_1 x(1+\lambda_nx)$ falls. Since the conductance of $M_2$ is also changing, use the current equations to locate the peak for the chosen parameters.

In the final conducting interval, $M_1$ is in triode and $M_2$ is saturated. As $w$ vanishes, $x$ and $g_{m1}$ go to zero. A reduced triode model can drop the modulation conductance of $M_1$ only where $\beta_1(A-x)(1+\lambda_nx)\gg\lambda_n I_{01}$. Retain it near $x=A$. Once $V_b\ge2.2\ \mathrm V$, $I_D=x=A_v=0$.

### Curve and numerical check

The Table 2.1 example uses $V_{in}=2.2$ V, $\beta_1=2.00$ and $\beta_2=1.52$ mA/V². The boundaries occur at 0.57702 V and 0.60361 V with gains of about 3.9835 and 3.8510 V/V in magnitude.

| Boundary | $V_b$ (V) | $V_{out}$ (V) | $\lvert A_v\rvert$ (V/V) |
|---|---:|---:|---:|
| $M_1$ enters triode | 0.57702 | 1.50000 | 3.9835 |
| $M_2$ enters saturation | 0.60361 | 1.40361 | 3.8510 |

At the first boundary, $x=A=1.50\ \mathrm V$, hence $g_{m1}=3.450\ \mathrm{mS}$ and $g_{ds1}+g_{ds2}\approx0.8661\ \mathrm{mS}$, giving $A_v\approx-3.9835\ \mathrm{V/V}$.

A stated $\lambda=0$ approximation is acceptable for the qualitative shape. With the same example bias it gives boundaries near 0.463 and 0.495 V with magnitudes about 8.33 and 6.33 V/V.

![Magnitude of the inverting common-source gain versus bias voltage](/q/R135/solution-gain.svg)
