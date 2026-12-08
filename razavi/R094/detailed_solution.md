# Detailed solution - R094

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For overdrive $u$, drain-source voltage magnitude $d\ge0$, and $\beta=\mu C_{ox}W/L$, use the Level 1 current magnitude
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

### Output KCL and operating regions

With $d=3\,\mathrm V-v$, the resistor and PMOS supply $d/R_D$ and $|I_{D2}|$ to the output. The NMOS sinks $I_{D1}$. Both sources are tied to their respective bulks. Use $(a,v)$ and $(u,d)$ as the overdrive and drain-voltage magnitude for the NMOS and PMOS, respectively.

$$I_{D1}(a,v)=d/R_D+|I_{D2}(u,d)|.$$

If $a\le0$, the pull-up resistor holds $v=3$ V even when $M_2$ is off. For $a>0$, increasing $V_{in}$ reduces the PMOS current at fixed $v$. Reducing $v$ restores KCL because both pull-up currents increase with $d$ and the NMOS sinks less current. Differentiating KCL gives $dv/dV_{in}=-g_{m2}/(1/R_D+g_{ds1}+g_{ds2})$, where $g_m$ and $g_{ds}$ are derivatives with respect to the overdrive and drain-voltage magnitude. If $M_2$ starts well inside triode, its resistance is approximately $1/(\beta_2u)$ for small $d$. The initial drop from 3 V can then be small. When both devices saturate, their smaller $g_{ds}$ can yield a steeper slope.

### Locating the boundaries and the plateau

To find $M_2$'s triode/saturation boundary, insert $v=3-u$ and $d=u>0$ into KCL, using $|I_{D2}|=\tfrac12\beta_2u^2(1+\lambda_pu)$. Retain a root in the input sweep, and use $v$ relative to $a$ to choose the NMOS law there. To find $M_1$'s boundary, insert $v=a$ into KCL and check the PMOS region there. The PMOS cuts off at $V_{in}=2.2$ V, after which the solution is independent of input. Setting $I_{D1}=I_1(1+\lambda_n v)$ gives
$$v=\frac{3\,\mathrm V-R_DI_1}{1+\lambda_nR_DI_1},\qquad I_1=\tfrac12\beta_1a^2.$$
Check $v\ge a$. Otherwise use $I_{D1}=\beta_1(av-v^2/2)(1+\lambda_n v)$ and solve the resistor balance for $0<v<a$. In the ideal $\lambda=0$ approximation, the saturated plateau becomes $3\,\mathrm V-R_DI_1$, and the slope when both transistors are saturated becomes $-g_{m2}R_D$.

### Numerical sketch

Use $V_b=1.0$ V, $R_D=20\,\mathrm{k}\Omega$, and $(\beta_1,\beta_2)=(2,1)\,\mathrm{mA/V^2}$. Here $a=0.30$ V and $I_1=0.090$ mA. Substitution into the plateau formula gives $(3-1.80)/(1+0.18)=1.017$ V, above $a$. Since the on-branch is decreasing and ends there, $M_1$ is saturated throughout. At the PMOS boundary $v=3-u$, the KCL becomes $0.090[1+0.1(3-u)]=u/20+0.5u^2(1+0.2u)$ in mA with voltages in V. It gives $u=0.414$ V. The two on-region formulas agree there and approach the plateau with zero slope at cutoff.

| $V_{in}$ (V) | 0 | 1.700 | 1.786 | 1.900 | 2.200–3.000 |
|---|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 2.948 | 2.739 | 2.586 | 1.941 | 1.017 |
| $M_2$ region | Triode | Triode | Boundary | Saturation | Cutoff |

For the same illustrative sizes and bias but $\lambda=0$, the PMOS region boundary is at $V_{in}=1.823$ V and the plateau is at 1.200 V.

![Illustrative characteristic](/q/R094/solution-vout.svg)
