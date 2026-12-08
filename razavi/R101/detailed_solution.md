# Detailed solution - R101

### Device model

Use $V_{TH0}=0.7\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1, with $V_{DD}=3\,\mathrm V$. Define the transconductance parameter $\beta=\mu_nC_{ox}(W/L)_1$. For overdrive $a=V_b-0.7\,\mathrm V$ and drain-source voltage $V_X\ge0$, the Level 1 drain current of $M_1$ is
$$
I_{D1}(a,V_X)=
\begin{cases}
0, & a\le0,\\
\beta(aV_X-V_X^2/2)(1+\lambda_n V_X), & 0\le V_X<a,\\
\tfrac12\beta a^2(1+\lambda_n V_X), & V_X\ge a>0.
\end{cases}
$$

### Drain-node balance

Both $I_X$ and $(3\,\mathrm V-V_X)/R_D$ flow into the drain node. The NMOS takes their sum. Its source and bulk are grounded, so $V_{DS1}=V_X$ and the overdrive is $a=V_b-0.7\,\mathrm V$. Therefore
$$I_X=I_{D1}(a,V_X)-\frac{3\,\mathrm V-V_X}{R_D}.$$
At $V_X=0$, the NMOS current is zero for any bias, so $I_X=-3\,\mathrm V/R_D$. If $a\le0$ there is no transistor current anywhere and only the resistor line remains. If $a\ge3$ V there is no saturation interval of nonzero width in the sweep.

### Rising branches and zero crossing

For $a>0$, the triode law is $\beta(aV_X-V_X^2/2)(1+\lambda_n V_X)$. The slope of $I_X$ there is
$$\frac1{R_D}+\beta(a-V_X)(1+\lambda_n V_X)+\lambda_n\beta(aV_X-V_X^2/2)>0.$$
At $V_X=a$ both the current and the slope agree with the saturated branch, where $I_{D1}=I_0(1+\lambda_n V_X)$ and $I_0=\beta a^2/2$. The saturation line has slope $1/R_D+\lambda_n I_0$. Its endpoint at 3 V, if reached in saturation, is $I_0(1+\lambda_n\,3\,\mathrm V)$ because the resistor has no voltage across it. With $a>0$, the zero crossing is unique since the endpoint is positive and the curve strictly increases. Solve the current balance at zero using the law for the region in which the root lies.

### Numerical sketch

Take $V_b=1.2$ V, $\beta=4\,\mathrm{mA/V^2}$ and $R_D=10\,\mathrm{k}\Omega$. Then $a=0.5$ V and $I_0=0.500$ mA. At $V_X=a$, $I_X=0.500(1+0.1\times0.5)-0.250=0.275$ mA. Since the start is negative, the zero is below $a$. Equating the triode current to $(3-V_X)/10$ in mA gives
$$4\left(0.5\,V_X-\frac{V_X^2}{2}\right)(1+0.1\,V_X)=\frac{3-V_X}{10},$$
whose root in $(0,0.5\,\mathrm V)$ is $V_X\approx0.167$ V. The saturation slope is $0.100+0.050=0.150$ mS.

| $V_X$ (V) | 0 | 0.167 | 0.500 | 1.000 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $I_X$ (mA) | −0.300 | 0 | 0.275 | 0.350 | 0.650 |

With explicit $\lambda=0$, the same example has a saturation slope of 0.100 mS and an endpoint of 0.500 mA.

![Illustrative characteristic](/q/R101/solution-01.svg)
