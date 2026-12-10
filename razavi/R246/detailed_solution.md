# Detailed solution - R246

### 1. Reference branch

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, and adopt the first-order square-law model neglecting channel-length modulation ($\lambda=0$). Both NMOS bulks are tied to ground ($2|\phi_F|=2\Phi_F=0.9\ \mathrm V$ and $\gamma=0.45\ \mathrm{V^{1/2}}$ from Table 2.1); the source of diode-connected $M_2$ returns to ground through $R_2$, while the source of $M_1$ is grounded directly. For $0\le V_{DD}\le V_{TH0}$, both devices are off and $V_X=V_Y=V_{DD}$. For $V_{DD}>V_{TH0}=0.7\ \mathrm V$, $M_2$ is saturated. With $I_2$ its drain current,


$$
V_{SB2}=R_2I_2,\qquad
V_{TH2}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB2}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{SB2}+V_{TH2}+\sqrt{2I_2/\beta},\qquad V_{DD}=V_X+R_1I_2.
$$

The quantity $V_X+R_1I_2$ is strictly increasing in $I_2$, so a given supply above threshold specifies a unique $I_2>0$.

### 2. Output branch and its regions

The overdrive of $M_1$ is $V_{OV1}=V_X-V_{TH0}$. First compute the saturation candidate $V_Y=V_{DD}-R_1\beta V_{OV1}^2/2$. This is valid if $V_Y\ge V_{OV1}$.
$$
\frac{V_{DD}-V_Y}{R_1}=
\begin{cases}
\frac{\beta}{2}V_{OV1}^2,& V_Y\ge V_{OV1},\\
\beta(V_{OV1}V_Y-V_Y^2/2),&0\le V_Y<V_{OV1},
\end{cases}
\qquad V_{OV1}=V_X-V_{TH0}.
$$
If the saturation candidate is below $V_{OV1}$, multiply the triode equation by $R_1$ and rearrange. The second line gives the smaller root in an equivalent form.
$$
\tfrac12\beta R_1 V_Y^2-(1+\beta R_1V_{OV1})V_Y+V_{DD}=0.
$$
$$
V_Y=\frac{2V_{DD}}{1+\beta R_1V_{OV1}+
\sqrt{(1+\beta R_1V_{OV1})^2-2\beta R_1V_{DD}}}.
$$
As $V_Y$ decreases within triode, the resistor current increases and the transistor current decreases. At $V_Y=0$ the resistor supplies more than the transistor draws. At $V_Y=V_{OV1}$ it supplies less. The smaller root is therefore the unique solution in $[0,V_{OV1})$. At $V_Y=V_X$ the grounded-source $M_1$ would be saturated and would draw more than $I_2$, so the actual balance is below $V_X$.

### 3. Slopes and examples

Differentiate the body-effect threshold and the reference-branch equations, then use $V_{DD}=V_X+R_1I_2$ to obtain the slope of $V_X$.
$$
\frac{dV_{TH2}}{dV_{SB2}}=
\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB2}}}
=\frac{0.45\ \mathrm{V}^{1/2}}{2\sqrt{0.9\ \mathrm V+V_{SB2}}},\qquad
\frac{dV_X}{dI_2}=\frac{1}{\sqrt{2\beta I_2}}+
R_2\left(1+\frac{dV_{TH2}}{dV_{SB2}}\right).
$$
$$
\frac{dV_X}{dV_{DD}}=\frac{dV_X/dI_2}{R_1+dV_X/dI_2}>0 .
$$
In saturation, $\frac{dV_Y}{dV_{DD}}=1-R_1\beta V_{OV1}\,dV_X/dV_{DD}$. If this derivative changes from positive to negative within saturation, $V_Y$ peaks. Differentiating the triode equation gives
$$
\frac{dV_Y}{dV_{DD}}=\frac{1-R_1\beta V_Y\,dV_X/dV_{DD}}{1+R_1\beta(V_{OV1}-V_Y)} .
$$
At $V_Y=V_{OV1}$ the denominator is 1 and the numerator is the saturation derivative. The slope of $V_Y$ is therefore continuous at this boundary.

With $\beta=2.68\ \mathrm{mA/V^2}$, $R_1=5\ \mathrm{k}\Omega$, and $R_2=1\ \mathrm{k}\Omega$ ($\lambda=0$), $V_Y$ peaks at about 0.805 V when $V_{DD}=0.997$ V. The region changes at 1.718 V, where $V_Y=V_{OV1}=0.437$ V. At the textbook default 3 V supply, $(V_X,V_Y)\approx(1.528,0.297)$ V. Extrapolating the ideal model to very large $V_{DD}$, $V_X\approx[R_2/(R_1+R_2)]V_{DD}$ and the deep-triode balance $V_{DD}/R_1\approx\beta V_X V_Y$ give the positive asymptote $V_Y\to(R_1+R_2)/(\beta R_1R_2)$ (about $0.448\ \mathrm V$ for the first example). With the same resistors and $\beta=0.20\ \mathrm{mA/V^2}$, the output remains rising and $M_1$ stays saturated up to 3 V, where $(V_X,V_Y)\approx(2.181,1.903)$ V. Retaining Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ slightly shifts the peak and triode boundary without changing the three-region qualitative shape.

![Supply sweep of the two node voltages](/q/R246/solution-voltage-sweep.svg)
