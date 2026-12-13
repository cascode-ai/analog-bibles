# Detailed solution - R263

### Fixed gate voltage and the charging branch

The reference current flows through diode-connected $M_2$, whose source is grounded. The gates at X draw no current, so the reference branch fixes $V_X$ independently of $C_1$. With grounded bulks, $\lambda\approx0$, $\beta=\mu_n C_{\rm ox}(W/L)$ and $V_{T0}=0.7\,\mathrm V$, the diode current gives

$$
u_0=\sqrt{2I_{\rm REF}/\beta},\qquad V_X=V_{T0}+u_0.
$$

In the output branch, $C_1$ connects the source $S$ of $M_1$ to ground and starts discharged. At the drain, $R_1$ feeds node Y. Thus $S(0)=0$, $C_1\,dS/dt=I_{D1}$, and $V_Y=V_{DD}-R_1 I_{D1}$.

### Select the current law

Use $V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$ with $\Phi=0.9\,\mathrm V$ and $\gamma=0.45\,\mathrm{V}^{1/2}$. For $u=V_X-S-V_T(S)>0$, saturation requires

$$
V_Y-S\ge u \quad\Longleftrightarrow\quad V_Y\ge V_X-V_T(S).
$$

The saturation trial is $V_Y=V_{DD}-R_1\beta u^2/2$. At $S=0$, test $V_{DD}-R_1 I_{\rm REF}\ge u_0$. If it holds, the branch stays saturated because rising $S$ reduces $u$, which increases the trial voltage, while $V_X-V_T(S)$ is nonincreasing.

If the initial test fails, feed the triode current into the same load line. For $w=V_Y-S$ and $a=R_1\beta$, the physical solution is

$$
\begin{aligned}
\frac{V_{DD}-V_Y}{R_1}&=\beta(uw-w^2/2),\\
w&=\frac{2(V_{DD}-S)}{1+au+\sqrt{(1+au)^2-2a(V_{DD}-S)}}\qquad(0\le w<u).
\end{aligned}
$$

As $S$ rises, both $u$ and $w$ decrease at fixed $V_Y$, so the current at that trial drain voltage decreases. On the load line this raises $V_Y$. When $V_Y=V_X-V_T(S)$ the two region laws agree. For example, $V_{DD}>u_0$ supplies enough headroom for the saturated tail toward $S+V_T(S)=V_X$.

### Time dependence in saturation

The charging equation is $C_1\,dS/dt=\beta u^2/2$. Since $du/dS=-(1+dV_T/dS)$,

$$
\frac{du}{dt}
=-\left(1+\frac{\gamma}{2\sqrt{\Phi+S}}\right)\frac{\beta u^2}{2C_1}.
$$

With body effect omitted, integration for the initially saturated case gives $1/u(t)=1/u_0+\beta t/(2C_1)$. Therefore $u=u_0/(1+t/\tau)$ and $I_{D1}=I_{\rm REF}/(1+t/\tau)^2$, with $\tau=2C_1/(\beta u_0)$. Body effect speeds up the decay and lowers the final source voltage. Its derivative remains finite at the limit, so $u$ still decays as $1/t$ and $V_{DD}-V_Y$ as $1/t^2$.

### Numerical example

Take $V_{DD}=3\,\mathrm V$, $\beta=2.68\,\mathrm{mA/V^2}$, $I_{\rm REF}=100\,\mu\mathrm A$, $R_1=10\,\mathrm{k\Omega}$, and $C_1=10\,\mathrm{pF}$. Then $u_0=0.27318\,\mathrm V$ and $V_X=0.97318\,\mathrm V$. The initial output $3\,\mathrm V-(10\,\mathrm{k\Omega})(100\,\mu\mathrm A)=2\,\mathrm V$ exceeds the saturation boundary. The time scale without body effect is $27.3\,\mathrm{ns}$. Integrating the body-effect equation gives $S=0.12179\,\mathrm V$ at $27\,\mathrm{ns}$. The threshold law then gives $u\approx0.1234\,\mathrm V$, $I_{D1}\approx20.41\,\mu\mathrm A$, and $V_Y\approx2.796\,\mathrm V$. The final $S$ is $0.22318\,\mathrm V$ from $S+V_T(S)=0.97318\,\mathrm V$.

![Time plots of Vₓ and Vᵧ](/q/R263/solution-waveforms.svg)
