# Detailed solution - R104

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

### Establish the two currents

At $X$, the tester and $M_1$ supply current to $M_2$. Thus $I_X+I_{D1}=I_{D2}$. For the upper device, the source-to-bulk voltage is $x$, so $I_{D1}=F(V_{b1}-x-V_{TH}(x),3\,\mathrm V-x;\beta_1,\lambda_n)$. For the grounded source and bulk of $M_2$, $I_{D2}=F(V_{b2}-0.7\,\mathrm V,x;\beta_2,\lambda_n)$.

As $x$ rises, the upper device loses overdrive through both $V_{GS1}$ and the body-effect term, and its $V_{DS1}$ falls. The lower device has fixed overdrive and increasing $V_{DS2}$. These dependencies give a nondecreasing $I_X$.

### Locate the transitions

If $V_{b1}\le0.7$ V, the upper device is off across the sweep. Otherwise solve $x+V_{TH}(x)=V_{b1}$ and keep the cutoff only if reached. Before cutoff the upper device is saturated if $3\,\mathrm V-x\ge u_1$. A gate bias above $3\,\mathrm V+V_{TH}(x)$ puts the upper device in triode and may introduce another region boundary. The lower device stays off if $a_2=V_{b2}-0.7\,\mathrm V\le0$. For $a_2>0$, it is in triode below $a_2$ and saturated above $a_2$. A boundary can fall outside the sweep.

At $x=0$, $I_{D2}=0$. At $x=3$ V, $I_{D1}=0$. With opposite signs at the endpoints, find the crossing by equating the two current magnitudes. If only the upper branch can conduct, $I_X\le0$ and may reach a zero interval. If only the lower branch can conduct, $I_X\ge0$. Both off gives a zero line.

### Worked sketch

Use $V_{b1}=1.5$ V, $V_{b2}=1.2$ V and $\beta_1=\beta_2=2\,\mathrm{mA/V^2}$. At $x=0$, $M_1$ is saturated since $3>0.8$ V. Its current is $\tfrac12(2)(0.8)^2(1+0.1\times3)=0.832$ mA. The lower tube enters saturation at $0.500$ V. At this point $I_{D2}=0.250(1+0.050)=0.2625$ mA and $I_{D1}\approx0.04727$ mA. The upper cutoff is $x=0.66412$ V. Its current and derivative vanish there. Beyond cutoff, the slope is $0.1(0.250)=0.025$ mS. Setting $\lambda_n=0$ makes this saturated tail horizontal at 0.250 mA.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −0.832 |
| 0.2 | −0.231 |
| 0.31313 | 0 |
| 0.5 | 0.2152 |
| 0.66412 | 0.2666 |
| 1 | 0.275 |
| 3 | 0.325 |

![Illustrative test current](/q/R104/solution-01.svg)
