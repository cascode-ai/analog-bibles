# Detailed solution - R233

**Approach:** Use $M_1$ and diode-connected $M_2$ to find the reference current and PMOS overdrive. Then find the operating point of $M_3$ and $R_L$. After the reference current levels off, the output can flatten only when $M_3$ has enough voltage to saturate.

### 1. Cutoff and the reference branch

Let $a=V_{in}-V_{THN}>0$, $v=V_{DS1}$, $u=V_{SG2}-|V_{THP}|$ and $I=I_{D1}=|I_{D2}|$. Use $\beta_1=\mu_n C_{ox}(W/L)_1$ and $\beta_{2,3}=\mu_p C_{ox}(W/L)_{2,3}$. Each source and bulk are at the same potential, so use the given thresholds.

For $0\le V_{DD}\le |V_{THP}|$, the on-state channel of $M_1$ holds its drain at ground with zero current. Both PMOS devices have $V_{SG}=V_{DD}$ and are at or below threshold. The load resistor holds the output at zero.

Just above $0.8\ \mathrm V$, $M_1$ has $v<a$ and the conducting diode-connected $M_2$ is saturated. The device and branch equations are

$$
I=\beta_1(av-v^2/2)=\frac{\beta_2}{2}u^2,\qquad
V_{DD}=|V_{THP}|+v+u .
$$

Sweeping $v$ from 0 to $a$ parametrizes this rising segment. The conductances $g_{m2}=\beta_2u$ and $g_{ds1}=\beta_1(a-v)$ give $dI/dV_{DD}=(1/g_{m2}+1/g_{ds1})^{-1}$. The slope starts at zero when $u=0$ and returns to zero when $v=a$. Near onset, $v$ is of second order in $u$, giving $I\approx\beta_2(V_{DD}-|V_{THP}|)^2/2$.

At $v=a$ the input device reaches saturation and the reference current becomes constant. The boundary is

$$
I_{\rm sat}=\frac{\beta_1a^2}{2},\quad
u_s=\sqrt{\frac{2I_{\rm sat}}{\beta_2}},\quad
V_{DD,1}=|V_{THP}|+a+u_s .
$$

For $V_{DD}\ge V_{DD,1}$, use $u=u_s$ and $v=V_{DD}-|V_{THP}|-u_s$.

### 2. Output branch and plateau

The overdrive of $M_3$ is also $u$. Write its load equation for both possible regions, using $w=V_{SD3}$.

$$
\frac{V_{out}}{R_L}
=\begin{cases}
\beta_3u^2/2,& w\ge u,\\
\beta_3(uw-w^2/2),& 0\le w<u,
\end{cases}\qquad w=V_{DD}-V_{out}.
$$

First try the saturation value $V_{out}=R_L(\beta_3/\beta_2)I$ and check $V_{DD}-V_{out}\ge u$. If this fails, use the triode equation. Collecting the terms in $w$ gives a quadratic. The smaller root lies in $0\le w<u$ and gives

$$
B=1+R_L\beta_3 u,\qquad
w=\frac{2V_{DD}}{B+\sqrt{B^2-2R_L\beta_3 V_{DD}}},\qquad
V_{out}=V_{DD}-w .
$$

The current laws agree at $w=u$. The boundary condition is $R_L(\beta_3/\beta_2)I=|V_{THP}|+v$, which locates each region change for the specified parameters. When $M_3$ is in triode, saturation of $M_1$ fixes $u$, and the output can still vary with the supply. The output flattens once both $M_1$ and $M_3$ are saturated.

$$
V_{\max}=R_L\frac{\beta_3}{\beta_2}I_{\rm sat},\qquad
V_{DD,\rm flat}=\max\{V_{DD,1},\,V_{\max}+u_s\}.
$$

If that supply exceeds 3 V, the plateau lies outside the sweep.

### 3. Numerical checks and sketch

For illustration, take $V_{in}=1.0\ \mathrm V$, $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$, $(W/L)_1=10$ and $(W/L)_2=(W/L)_3=20$. Then $a=0.300\ \mathrm V$, $\beta_1=1.340\ \mathrm{mA/V^2}$ and $\beta_2=\beta_3=0.768\ \mathrm{mA/V^2}$. The saturation equations in Section 1 give $I_{\rm sat}=60.30\ \mu\mathrm A$, $u_s=0.39627\ \mathrm V$ and $V_{DD,1}=1.49627\ \mathrm V$.

- For $R_L=10\ \mathrm{k}\Omega$, the trial mirror output stays at or below $0.6030\ \mathrm V<|V_{THP}|$, so $M_3$ satisfies saturation whenever on. The plateau starts at $1.49627\ \mathrm V$.
- For $R_L=30\ \mathrm{k}\Omega$, the boundary equation in Section 2 first gives $v\approx0.08567\ \mathrm V$, or $V_{DD}\approx1.16295\ \mathrm V$. $M_3$ is in triode thereafter until $V_{DD}=1.8090\ \mathrm V+0.39627\ \mathrm V=2.20527\ \mathrm V$. The plateau is $1.8090\ \mathrm V$.
- At $V_{DD}=1.800\ \mathrm V$ with the larger load, $u=u_s$ and $B=1+(30\ \mathrm{k}\Omega)(0.768\ \mathrm{mA/V^2})(0.39627\ \mathrm V)\approx10.130$. The solution has $w\approx0.24716\ \mathrm V<u$, giving $V_{out}\approx1.55284\ \mathrm V$.

All tabulated output voltages are in V.

| $V_{DD}$ (V) | $R_L=10\ \mathrm{k}\Omega$ | $R_L=30\ \mathrm{k}\Omega$ |
|---|---:|---:|
| 0.8000 | 0 | 0 |
| 1.0000 | 0.1119 | 0.3358 |
| 1.1629 | 0.2952 | 0.8857 |
| 1.4963 | 0.6030 | 1.3084 |
| 1.8000 | 0.6030 | 1.5528 |
| 2.2053 | 0.6030 | 1.8090 |

![Supply-to-output transfer curves for two load resistances](/q/R233/solution-transfer.svg)

**Common mistake:** Applying the mirror ratio to $M_3$ in triode. Check $V_{SD3}\ge u$ before choosing the output current law.
