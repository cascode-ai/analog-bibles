# Detailed solution - R105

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

For an NMOS with grounded bulk and source at $s$, use $V_{TH}(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$ with voltages in volts.

Let $x=V_X$.

### Solve the current balance at the internal node

The upward test voltage fixes the source of $M_2$ at $x$. Its bulk is grounded, so its threshold is $V_{TH}(x)$. The PMOS source and bulk are at 3 V. With $Y$ at their joined drains, solve
$$
F(V_{b1}-x-V_{TH}(x),Y-x;\beta_2,\lambda_n)
=F(2.2\,\mathrm V-V_{b3},3\,\mathrm V-Y;\beta_3,\lambda_p)=J.
$$
For positive overdrives and $x<3$ V, the left side increases with $Y$ and the right side decreases. Find the root on $x\le Y\le3$ V, then use $I_X=F(V_{b2}-0.7\,\mathrm V,x;\beta_1,\lambda_n)-J$. If an upper device is off, set $J=0$. If the lower device is off, the curve follows $-J$ and can reach a zero interval.

### Determine the regions

For $M_2$ compare $Y$ to $V_{b1}-V_{TH}(x)$, with saturation on the high-$Y$ side. For $M_3$ compare $Y$ to $V_{b3}+0.8$ V, with saturation on the low-$Y$ side. For conducting devices, impose each equality in the balance to find the actual boundary. Then test $x+V_{TH}(x)=V_{b1}$ for $M_2$ cutoff and $x=V_{b2}-0.7$ V for $M_1$ saturation. Under the illustrated bias, the upper current decreases as $x$ increases, and $I_X$ rises. The adjacent laws have equal values and first derivatives at each crossed boundary.

In the $\lambda=0$ approximation, taking the smaller nominal saturation current works only when the smaller-current device can in fact saturate and the other can supply that current at the same feasible $Y$. For example, with $(\beta_2,\beta_3)=(2,1)\,\mathrm{mA/V^2}$, $V_{b1}=2.8$ V, $V_{b3}=0.9$ V and $x=0.99$ V, solving the two triode laws gives $Y=1.828$ V and $J=0.8368$ mA. Both devices are in triode because $1.70<Y<V_{b1}-V_{TH}(x)\approx1.908$ V. The smaller nominal saturation current is 0.8432 mA.

### Worked sketch

Use $(V_{b1},V_{b2},V_{b3})=(2,1,1.5)$ V and $(\beta_1,\beta_2,\beta_3)=(2,2,1)\,\mathrm{mA/V^2}$. At the $M_3$ boundary, $Y=2.300$ V and $J=\tfrac12(1)(0.7)^2(1+0.2\times0.7)=0.2793$ mA. Solving the $M_2$ equation gives $x=0.67250$ V, with $Y-x=1.62750$ V greater than its overdrive. $M_2$ first enters saturation at $0.61102$ V, leaving a finite interval with both upper devices saturated. $M_2$ cuts off at 1.09181 V. Beyond that point $M_1$ is saturated, so the example follows $I_X=0.090\,\mathrm{mA}(1+\lambda_n x)$.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −0.3844 |
| 0.3 | −0.2739 |
| 0.61102 | −0.239 |
| 0.65 | −0.204 |
| 0.6725 | −0.1832 |
| 0.84693 | 0 |
| 0.9 | 0.0383 |
| 1.09181 | 0.0998 |
| 3 | 0.117 |

![Illustrative test current](/q/R105/solution-r105.svg)
