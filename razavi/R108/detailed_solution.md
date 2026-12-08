# Detailed solution - R108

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

### Write KCL and test both saturation conditions

The PMOS injects current into the test node and the NMOS draws current from it. Both have source and bulk tied to the corresponding supply rail. Therefore
$$I_X=F(a,x;\beta_n,\lambda_n)-F(b,3\,\mathrm V-x;\beta_p,\lambda_p),$$
where $a=V_{b2}-0.7\,\mathrm V$ and $b=2.2\,\mathrm V-V_{b1}$. Check $a>0$ and $b>0$ before assigning on-regions. An active NMOS saturates for $x\ge a$, and an active PMOS saturates for $x\le c=V_{b1}+0.8\,\mathrm V$. If $a<c$, the example sequence is NMOS triode and PMOS saturation, then both saturated, then NMOS saturation and PMOS triode. If $c<a$, the intermediate region is both triode. Only the part within 0–3 V appears on the plot.

### Slopes and crossing

In the double saturation interval define $I_{10}=\beta_n a^2/2$ and $I_{20}=\beta_p b^2/2$. Then
$$I_X=I_{10}(1+\lambda_n x)-I_{20}[1+\lambda_p(3\,\mathrm V-x)].$$
This is a line of positive slope $\lambda_n I_{10}+\lambda_p I_{20}$ for the Table 2.1 model. The first derivatives match the adjacent triode laws at each region boundary. More generally, at fixed positive overdrive $F$ increases with drain-voltage magnitude, so $I_X$ increases when either branch is active. At $x=0$ only the PMOS can carry nonzero current and at $x=3$ V only the NMOS can. Both overdrives positive gives opposite endpoint signs and a unique interior crossing. Only one active branch gives a curve of one sign in the interior. Both branches off gives the zero line.

### Worked sketch

Take $V_{b1}=1.5$ V, $V_{b2}=1.0$ V, $\beta_n=4\,\mathrm{mA/V^2}$ and $\beta_p=1\,\mathrm{mA/V^2}$. Here $a=0.300$ V and $c=2.300$ V. The nominal saturation currents are 0.180 and 0.245 mA, giving $0.1(0.180)+0.2(0.245)=0.067$ mS in the central region. $I_X(2.300\,\mathrm V)=-0.0579$ mA and $I_X(3\,\mathrm V)=0.234$ mA, so use the PMOS triode law to find the zero. Setting $F(b,3\,\mathrm V-x;\beta_p,\lambda_p)=I_{10}(1+\lambda_n x)$ gives $x=2.57064$ V.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −0.392 |
| 0.3 | −0.1919 |
| 1.5 | −0.1115 |
| 2.3 | −0.0579 |
| 2.57064 | 0 |
| 2.7 | 0.0537 |
| 3 | 0.234 |

![Illustrative test current](/q/R108/solution-01.svg)
