# Detailed solution - R109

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

### Identify the device voltages and the sign

At $X$, both the test current and the PMOS current supply the NMOS, giving $I_X=I_{D1}-|I_{D2}|$. The upper PMOS has its gate and drain at $x$, so $V_{SG2}=V_{SD2}=3\,\mathrm V-x$. When its overdrive $2.2\,\mathrm V-x$ is positive it satisfies saturation. The lower NMOS source and bulk are grounded and its overdrive is $a=V_b-0.7\,\mathrm V$. Off for $a\le0$, it otherwise uses the triode law below $x=a$ and saturation above $a$. There is no interior NMOS saturation boundary when $a\ge3$ V.

The signed current is given below, with $[z]_+=\max(z,0)$.

$I_X=F(a,x;\beta_n,\lambda_n)-\tfrac12\beta_p[2.2\,\mathrm V-x]_+^2[1+\lambda_p(3\,\mathrm V-x)],$

### Join the branches

As $x$ increases, the NMOS current increases when on and the PMOS current decreases until its 2.2 V cutoff. Because the PMOS gate and drain move together, the magnitude of its slope contribution is $g_{m2}+g_{ds2}$ while it conducts. The PMOS current and this contribution both vanish at cutoff. Thus the curve is smooth at cutoff, with a positive slope if the NMOS is on. For $a>0$, $I_X(0)<0$ and $I_X(2.2\,\mathrm V)>0$, so the zero is unique and below cutoff. For $a\le0$ the current remains negative until cutoff and is zero thereafter.

### Worked sketch

Take $V_b=1.0$ V, $\beta_n=4\,\mathrm{mA/V^2}$ and $\beta_p=1\,\mathrm{mA/V^2}$. The NMOS transition is $x=0.300$ V, and its nominal saturation current is $0.180$ mA. At $x=0$ the PMOS supplies $0.5(2.2)^2(1+0.2\times3)=3.872$ mA, so $I_X=-3.872$ mA. The two currents balance at 1.62695 V, with the NMOS and PMOS both saturated. At 2.2 V the NMOS current is $0.180(1+0.1\times2.2)=0.2196$ mA. The remaining line rises with slope $0.018$ mS to $0.234$ mA. The same bias with $\lambda_n=\lambda_p=0$ would give a 1.600 V crossing and a flat 0.180 mA tail.

| $V_X$ (V) | $I_X$ (mA) |
|---:|---:|
| 0 | −3.872 |
| 0.3 | −2.5943 |
| 1 | −0.81 |
| 1.62695 | 0 |
| 2.2 | 0.2196 |
| 2.5 | 0.225 |
| 3 | 0.234 |

![Illustrative test current](/q/R109/solution-01.svg)
