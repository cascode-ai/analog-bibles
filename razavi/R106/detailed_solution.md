# Detailed solution - R106

### Device model

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$.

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

### Use the current directions at the internal node

Let $P$ be the voltage at the drain of $M_1$. The source symbol supplies $I_1$ to that node in the ideal-current-source model, provided its compliance permits $P$. The tester supplies $I_X$ through $M_2$ with the arrow shown, so $I_X+I_1=F(V_{b2}-0.7\,\mathrm V,P;\beta_1,\lambda_n)$. If $V_{b2}\le0.7$ V, $M_1$ is off and any feasible solution must have $I_X=-I_1$.

For $M_2$ set $s=\min(x,P)$, $d=|x-P|$ and $u_2=V_{b1}-s-V_{TH}(s)$. The source is at $P$ for $x>P$ and at $x$ for $x<P$. Its signed current into $P$ is $\operatorname{sgn}(x-P)F(u_2,d;\beta_2,\lambda_n)$. Equate it to $I_{D1}(P)-I_1$ and solve for $P$ within the assumed rail and compliance range. A negative solution for $I_X$ means the tester sinks part of $I_1$. Reverse conduction can itself reach saturation if $P-x\ge V_{b1}-x-V_{TH}(x)>0$.

### Test the zero and region changes

When $M_2$ has positive overdrive, a zero needs $x=P$ and $I_{D1}(P)=I_1$. When $M_2$ is off, solve $I_{D1}(P)=I_1$ and check $u_2\le0$ over any proposed zero-current interval. If $M_1$ cannot absorb $I_1$ at an allowed $P$ and $M_2$ cannot drain the excess toward $X$, the ideal equations have no admissible solution there. A quantitative curve for that case requires the actual current-source characteristic.

At an on-region boundary impose $P=V_{b2}-0.7\,\mathrm V$ for $M_1$ or $d=u_2>0$ for $M_2$. In forward operation the latter becomes $x=V_{b1}-V_{TH}(P)$. The order depends on bias. With both devices saturated in forward operation, the finite drain conductances give a small positive slope. In fact, if $g_1=dI_{D1}/dP$ and $G_2=g_{m2}+g_{mb2}+g_{ds2}$, small changes give $g_1\,dP=g_{ds2}\,dx-G_2\,dP$, so $dI_X/dx=g_1g_{ds2}/(g_1+G_2)$. Here $g_{m2}$ and $g_{mb2}$ are the gate and bulk transconductances.

### Worked sketch

Use $V_{b1}=1.8$ V, $V_{b2}=1.0$ V, $I_1=0.100$ mA and $(\beta_1,\beta_2)=(4,2)\,\mathrm{mA/V^2}$, assuming the source can supply that current at the computed node voltages. The equal-current solve gives $P=0.0301$ V at $x=0$, so $M_2$ conducts in reverse and is in triode. At the zero crossing, solve $4(0.3P-P^2/2)(1+0.1P)=0.100$ in V and mA to obtain $P=x=0.09878$ V. This is below $M_1$'s saturation boundary and gives positive $M_2$ overdrive.

At $P=0.300$ V, $I_X=\tfrac12(4)(0.3)^2(1+0.1\times0.3)-0.100=0.08540$ mA. The forward $M_2$ equation gives $x=0.36031$ V in triode. It reaches saturation at $x=0.96394$ V, where $P=0.66510$ V. By 3 V, $P=0.68628$ V and $I_X=0.09235$ mA. All computed example values of $P$ lie within the supply rails. The $\lambda_n=0$ limit can give a flat tail of 0.080 mA for this example.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −0.06556 |
| 0.09878 | 0 |
| 0.2 | 0.04962 |
| 0.36031 | 0.0854 |
| 0.96394 | 0.09197 |
| 1.5 | 0.09208 |
| 3 | 0.09235 |

![Illustrative test current](/q/R106/solution-r106.svg)
