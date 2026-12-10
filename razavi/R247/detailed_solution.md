# Detailed solution - R247

### 1. Find X from the reference branch

Let $\beta=\mu_n C_{ox}(W/L)$ for both identical NMOS transistors, and assume both bulks are grounded under standard CMOS biasing, with Table 2.1 parameters $V_{TH0}=0.7\ \mathrm V$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm V$. For the first-order sketch, neglect channel-length modulation ($\lambda=0$). The source and bulk of diode-connected $M_2$ are grounded. For $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$, both devices are off and $V_X=V_Y=V_{DD}$. For $V_{DD}>V_{TH0}$, $M_2$ is saturated and $I_2=\beta(V_X-V_{TH0})^2/2$. Substituting in $V_{DD}=V_X+R_1I_2$ gives a quadratic in the overdrive $V_X-V_{TH0}$. Taking its positive root gives the expression for $V_X$ below.

### 2. Solve for the current in the degenerated branch

Assume $M_1$ is saturated. Its gate voltage is the sum of its source voltage, threshold, and overdrive. The right-hand side of that relation increases strictly with $I_1$. It equals $V_{TH0}$ at $I_1=0$ and exceeds $V_X$ at $I_1=I_2$ because both $V_{SB1}$ and the body-effect increment increase the required gate voltage. Thus the unique solution satisfies $0<I_1<I_2$.


$$
V_{SB1}=R_2I_1,\qquad
V_{TH1}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{TH0}+\frac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1}{\beta R_1},
\qquad V_{DD}>V_{TH0}=0.7\ \mathrm V .
$$
$$
V_X=V_{SB1}+V_{TH1}+\sqrt{2I_1/\beta},\qquad V_Y=V_{DD}-R_1I_1.
$$

The right $R_1$ drops less voltage than the left one, so $V_Y>V_X$. Since $V_{TH1}\ge V_{TH0}>0$,
$$
V_Y>V_X>V_X-V_{TH1}
\quad\Longrightarrow\quad
V_{DS1}=V_Y-V_{SB1}>V_X-V_{SB1}-V_{TH1}=V_{OV1}.
$$
Canceling the common $V_{SB1}$ shows that the saturation test is $V_Y\ge V_X-V_{TH1}$. Thus $M_1$ stays saturated throughout conduction. Even with Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$), if $V_Y\le V_X$ were assumed then $M_1$ would have both smaller $V_{GS}$ and smaller $V_{DS}$ (and higher $V_{TH1}$) than $M_2$, forcing $I_1<I_2$ and hence $V_Y=V_{DD}-R_1I_1>V_{DD}-R_1I_2=V_X$, a contradiction; therefore $\lambda>0$ only lowers $V_Y$ slightly while $V_X<V_Y<V_{DD}$ and $M_1$ saturation remain strictly valid.

### 3. Slopes and example

Body effect gives $\frac{dV_{TH1}}{dV_{SB1}}=
\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB1}}}>0$. Use $I_1<I_2$ to compare the branch derivatives. Differentiate $V_{DD}=V_X+R_1I_2$ for the reference slope. For the output, apply the chain rule to $I_1(V_X(V_{DD}))$ in $V_Y=V_{DD}-R_1I_1$.
$$
\frac{dV_X}{dI_1}=\frac{1}{\sqrt{2\beta I_1}}+
R_2\left(1+\frac{dV_{TH1}}{dV_{SB1}}\right)
>\frac{1}{\sqrt{2\beta I_2}}=\frac{1}{g_{m2}} .
$$
$$
\frac{dV_X}{dV_{DD}}=\frac{1}{1+R_1g_{m2}},\qquad
\frac{dV_Y}{dV_{DD}}=1-R_1\frac{dI_1}{dV_X}\frac{dV_X}{dV_{DD}}.
$$
$$
1>\frac{dV_Y}{dV_{DD}}>1-R_1g_{m2}\frac{dV_X}{dV_{DD}}
=\frac{1}{1+R_1g_{m2}}=\frac{dV_X}{dV_{DD}}.
$$
The upper bound follows from $dI_1/dV_X>0$, and the lower bound from $dI_1/dV_X<g_{m2}$. As the supply approaches turn-on, $g_{m2}\to0$ and both slopes tend to 1.

With $\beta=2.68\ \mathrm{mA/V^2}$, $R_1=5\ \mathrm{k}\Omega$, and $R_2=1\ \mathrm{k}\Omega$, at 2 V the two nodes are about 1.072 V and 1.546 V. At 3 V they reach 1.216 V and 2.256 V.

![Supply sweep of the two node voltages](/q/R247/solution-voltage-sweep.svg)
