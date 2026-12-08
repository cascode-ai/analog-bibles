# Detailed solution - R103

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For overdrive $u$, drain-source voltage magnitude $d\ge0$, and $\beta=\mu C_{ox}W/L$, use the Level 1 current magnitude
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

For the NMOS with a raised source $s=V_{SB}$, use
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### Source-node and drain-node balances

$V_X$ sets the NMOS source voltage. The tester and transistor supply currents to the source node, and $R_S$ takes their sum. The transistor draws current from the supply through $R_D$. Thus
$$I_X=\frac{V_X}{R_S}-I_{D1},\qquad V_D=3\,\mathrm V-R_DI_{D1}.$$
The grounded bulk gives $V_{SB}=V_X$. As $V_X$ rises, $V_{GS}=V_b-V_X$ decreases and $V_{TH}(V_X)$ increases. The overdrive $u=V_b-V_X-V_{TH}(V_X)$ is therefore strictly decreasing. If $u(0)\le0$, the transistor is always off. If $u(0)>0$, solve $V_X+V_{TH}(V_X)=V_b$ for cutoff. Keep the transition only if it lies between 0 and 3 V. A positive cutoff root is lower than $V_b-0.7$ V due to body effect.

### Select the conduction law and check continuity

In saturation $I_{D1}=A(1+\lambda_n V_{DS})$ with $A=\beta u^2/2$. Substituting $V_{DS}=3\,\mathrm V-V_X-R_DI_{D1}$ and isolating the current gives
$$I_{D1}=\frac{A[1+\lambda_n(3\,\mathrm V-V_X)]}{1+\lambda_n R_D A}.$$
Check $V_{DS}\ge u>0$. Otherwise, for $u>0$, solve $I_{D1}=\beta(uV_{DS}-V_{DS}^2/2)(1+\lambda_n V_{DS})$ with the drain equation in $0\le V_{DS}<u$. For an on-region boundary set $V_D=V_b-V_{TH}(V_X)$, equivalently $V_{DS}=u$. A large $R_D$ can put the device in triode at the start.

For the on branch, let $g_m$, $g_{mb}$ and $g_{ds}$ be the gate transconductance, bulk transconductance and drain conductance. Since $\delta V_D=-R_D\delta I_{D1}$, the change of current is $\delta I_{D1}=-(g_m+g_{mb}+g_{ds})\delta V_X-g_{ds}R_D\delta I_{D1}$. Then
$$\frac{dI_X}{dV_X}=\frac1{R_S}+\frac{g_m+g_{mb}+g_{ds}}{1+R_Dg_{ds}}>0.$$
If cutoff is reached from the on side, the square-law current and its derivative vanish there. The curve joins the resistor straight line, which reaches $3\,\mathrm V/R_S$ at the endpoint. If the transistor is still on at 3 V, $V_{DS}$ is zero there and the endpoint is still $3\,\mathrm V/R_S$. An on device can approach the endpoint with a different slope. In saturation with $\lambda=0$, the expression reduces to $1/R_S+g_m+g_{mb}$.

### Numerical sketch

Take $V_b=1.5$ V, $\beta=2\,\mathrm{mA/V^2}$ and $R_D=R_S=2\,\mathrm{k}\Omega$. At $V_X=0$, the overdrive is 0.8 V and $A=0.640$ mA. Substitution gives $I_{D1}=0.640(1+0.30)/(1+0.128)=0.738$ mA and $V_D=1.525$ V, so the saturation check holds. The zero lies at $V_X=0.348$ V by setting $I_{D1}=V_X/R_S$. The cutoff equation gives $V_X=0.6641$ V.

| $V_X$ (V) | 0 | 0.348 | 0.500 | 0.664 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $I_X$ (mA) | −0.738 | 0 | 0.203 | 0.332 | 1.500 |

With only $R_D$ increased to $10\,\mathrm{k}\Omega$, the triode solution at $V_X=0$ gives $V_D=0.196$ V and $I_X=-0.2804$ mA. Imposing $V_{DS}=u$ then locates the triode-to-saturation boundary at $V_X\approx0.274$ V. With the plotted $R_D=2\,\mathrm{k}\Omega$ but $\lambda=0$, the starting current is $-0.640$ mA and the zero is 0.325 V.

![Illustrative characteristic](/q/R103/solution-01.svg)
