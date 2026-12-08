# Detailed solution - R107

### Device model

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$.

Use the Table 2.1 Level 1 current magnitude. For overdrive $u$, drain-voltage magnitude $d\ge0$ and $\beta=\mu C_{ox}W/L$,
$$
F(u,d;\beta,\lambda)=
\begin{cases}
0,&u\le0,\\
\beta(ud-d^2/2)(1+\lambda d),&0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d),&d\ge u>0.
\end{cases}
$$

Let $x=V_X$.

### Reduce the two gate connections

At DC, the insulated gates draw no current. With finite $R_1$, its zero current makes $V_G=x$. Thus $V_{GS1}=V_{DS1}=x$ and $V_{SG2}=V_{SD2}=3\,\mathrm V-x$. Each device that passes its threshold already satisfies the saturation inequality. Their source and bulk voltages are identical in each device.

The tester and PMOS supply the NMOS current. Using $I_X=I_{D1}-|I_{D2}|$ gives a negative PMOS-only branch for $0\le x\le0.7$ V, the difference of both currents for $0.7<x<2.2$ V, and a positive NMOS-only branch for $2.2\le x\le3$ V. At a threshold the current and slope of the device entering or leaving conduction are both zero. The slope contribution of each conducting device to $I_X$ is its gate transconductance plus its drain conductance, since the gate and drain voltages move together. Hence the three branches join smoothly. For strictly positive sizes the endpoint signs differ and the single balance point lies in the overlap. With $\lambda_n=\lambda_p=0$ and equal sizes, the difference of the two squared overdrives is linear in the overlap. The finite modulation factors make that segment curved.

Combining the branches with $[z]_+=\max(z,0)$ gives

$I_X=\frac{\beta_n}{2}[x-0.7\,\mathrm V]_+^2(1+\lambda_n x)-\frac{\beta_p}{2}[2.2\,\mathrm V-x]_+^2[1+\lambda_p(3\,\mathrm V-x)].$

### Worked sketch

For $\beta_n=\beta_p=1\,\mathrm{mA/V^2}$, the PMOS-only start is $I_X(0)=-\tfrac12(1)(2.2)^2(1+0.2\times3)=-3.872$ mA. At $x=3$ V the NMOS alone gives $\tfrac12(1)(2.3)^2(1+0.1\times3)=3.4385$ mA. Equating the two saturation currents gives zero at 1.47415 V, within the overlap.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −3.872 |
| 0.7 | −1.6425 |
| 1 | −0.9585 |
| 1.47415 | 0 |
| 1.8 | 0.6147 |
| 2.2 | 1.3725 |
| 3 | 3.4385 |

![Illustrative test current](/q/R107/solution-r107.svg)
