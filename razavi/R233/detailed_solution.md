# Detailed solution - R233

**Approach:** Use $M_1$ and diode-connected $M_2$ to find the reference current and PMOS overdrive, then solve the output branch ($M_3$ and $R_L$). Present the closed-form first-order square-law solution ($\lambda=0$) first, then quantify the significant upward slope introduced in saturation by Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$).

### 1. Modeling assumptions, cutoff, and the reference branch ($\lambda=0$ baseline)

Assume $V_{in}$ is a constant DC bias above threshold, $V_{in}>V_{THN}=0.7\ \mathrm{V}$, so $a=V_{in}-V_{THN}>0$ (if $V_{in}\le V_{THN}$, $M_1$ stays off and $V_{out}=0$ for all $V_{DD}$). Use standard CMOS bulk connections—NMOS source and bulk grounded ($V_{SB1}=0$, $V_{THN}=0.7\ \mathrm{V}$) and PMOS sources and bulks tied to $V_{DD}$ ($V_{BS2}=V_{BS3}=0$, $|V_{THP}|=0.8\ \mathrm{V}$)—so there is no body effect. Let $v=V_{DS1}$, $u=V_{SG2}-|V_{THP}|$, $I=I_{D1}=|I_{D2}|$, $\beta_1=\mu_n C_{ox}(W/L)_1$, and $\beta_{2,3}=\mu_p C_{ox}(W/L)_{2,3}$.

For $0\le V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$, the on-state channel of $M_1$ holds its drain at ground with zero current. Both PMOS devices have $V_{SG}=V_{DD}\le|V_{THP}|$ and remain off, so $R_L$ holds $V_{out}=0$.

Just above $0.8\ \mathrm{V}$, $M_1$ has $v<a$ (triode) and the conducting diode-connected $M_2$ is saturated. Under the $\lambda=0$ baseline,
$$
I=\beta_1(av-v^2/2)=\frac{\beta_2}{2}u^2,\qquad
V_{DD}=|V_{THP}|+v+u .
$$

Sweeping $v$ from $0$ to $a$ parametrizes this rising segment. With $g_{m2}=\beta_2u$ and $g_{ds1}=\beta_1(a-v)$, differentiation gives $dI/dV_{DD}=(1/g_{m2}+1/g_{ds1})^{-1}$. The slope starts at zero when $u=0$ and returns to zero when $v=a$. Near onset, $v$ is second order in $u$, giving $I\approx\beta_2(V_{DD}-|V_{THP}|)^2/2$.

At $v=a$, $M_1$ reaches saturation and the $\lambda=0$ reference current becomes constant:
$$
I_{\rm sat}=\frac{\beta_1a^2}{2},\quad
u_s=\sqrt{\frac{2I_{\rm sat}}{\beta_2}},\quad
V_{DD,1}=|V_{THP}|+a+u_s .
$$
For $V_{DD}\ge V_{DD,1}$ under $\lambda=0$, $u=u_s$ and $v=V_{DD}-|V_{THP}|-u_s$.

### 2. Output branch, $M_3$ compliance, and $\lambda=0$ plateau

The overdrive of $M_3$ is also $u$. With $w=V_{SD3}=V_{DD}-V_{out}$, the $\lambda=0$ load-line equation is
$$
\frac{V_{out}}{R_L}
=\begin{cases}
\beta_3u^2/2,& w\ge u,\\
\beta_3(uw-w^2/2),& 0\le w<u,
\end{cases}\qquad w=V_{DD}-V_{out}.
$$

First test the saturation value $V_{out}=R_L(\beta_3/\beta_2)I$ against $V_{DD}-V_{out}\ge u$. If it fails, solve the triode quadratic for the smaller root in $0\le w<u$:
$$
B=1+R_L\beta_3 u,\qquad
w=\frac{2V_{DD}}{B+\sqrt{B^2-2R_L\beta_3 V_{DD}}},\qquad
V_{out}=V_{DD}-w .
$$

The two laws meet at $w=u$, i.e., $R_L(\beta_3/\beta_2)I=|V_{THP}|+v$, which locates each $M_3$ region boundary. While $M_3$ is in triode, saturation of $M_1$ fixes $u$ yet $V_{out}$ still rises with $V_{DD}$. Under $\lambda=0$, the output flattens only once both $M_1$ and $M_3$ are saturated:
$$
V_{\max}=R_L\frac{\beta_3}{\beta_2}I_{\rm sat},\qquad
V_{DD,\rm flat}=\max\{V_{DD,1},\,V_{\max}+u_s\}.
$$
If $V_{DD,\rm flat}>3\ \mathrm{V}$, the plateau lies beyond the $0\text{–}3\ \mathrm{V}$ sweep.

### 3. Effect of channel-length modulation (Table 2.1 $\lambda\ne0$)

With Table 2.1 Level 1 SPICE parameters ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$), each branch current includes $(1+\lambda V_{DS})$ (or $(1+\lambda_p V_{SD})$). In the dual-saturation region ($V_{DD}>V_{DD,\rm flat}$),
$$
I=\frac{\beta_1}{2}a^2(1+\lambda_n v)=\frac{\beta_2}{2}u^2[1+\lambda_p(|V_{THP}|+u)],\qquad
\frac{V_{out}}{R_L}=\frac{\beta_3}{\beta_2}I\frac{1+\lambda_p(V_{DD}-V_{out})}{1+\lambda_p(|V_{THP}|+u)}.
$$
Because both $v=V_{DD}-|V_{THP}|-u$ and $V_{SD3}=V_{DD}-V_{out}$ rise with $V_{DD}$ while $u$ changes slowly, both $I$ and the PMOS mirror factor increase with $V_{DD}$. Thus $V_{out}$ does not flatten above $V_{DD,\rm flat}$, but climbs with a clear positive slope.

### 4. Numerical checks and sketch

For illustration, take $V_{in}=1.0\ \mathrm{V}$, $(W/L)_1=10$, $(W/L)_2=(W/L)_3=20$, and the full Table 2.1 Level 1 process values $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$ and $\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$. Then $a=0.300\ \mathrm{V}$, $\beta_1=1.340\ \mathrm{mA/V^2}$, and $\beta_2=\beta_3=0.768\ \mathrm{mA/V^2}$.

Under $\lambda=0$: $I_{\rm sat}=60.30\ \mu\mathrm{A}$, $u_s=0.39627\ \mathrm{V}$, and $V_{DD,1}=1.49627\ \mathrm{V}$.
- For $R_L=10\ \mathrm{k}\Omega$, $V_{out}\le0.6030\ \mathrm{V}<|V_{THP}|$, so $M_3$ stays saturated whenever on and the $\lambda=0$ plateau begins at $1.49627\ \mathrm{V}$.
- For $R_L=30\ \mathrm{k}\Omega$, $M_3$ enters triode at $v\approx0.08567\ \mathrm{V}$ ($V_{DD}\approx1.16295\ \mathrm{V}$) and re-enters saturation at $V_{DD}=1.8090\ \mathrm{V}+0.39627\ \mathrm{V}=2.20527\ \mathrm{V}$ (plateau $1.8090\ \mathrm{V}$). At $V_{DD}=1.800\ \mathrm{V}$, $u=u_s$, $B\approx10.130$, $w\approx0.24716\ \mathrm{V}<u$, giving $V_{out}\approx1.55284\ \mathrm{V}$.

With Table 2.1 $\lambda_n=0.1\ \mathrm{V}^{-1}$ and $\lambda_p=0.2\ \mathrm{V}^{-1}$, $M_1$ reaches saturation slightly earlier ($V_{DD,1}\approx1.462\ \mathrm{V}$), and above saturation $V_{out}$ rises significantly—by $+37\%$ at $V_{DD}=3.0\ \mathrm{V}$ for $R_L=10\ \mathrm{k}\Omega$ and $+13.5\%$ for $R_L=30\ \mathrm{k}\Omega$. All voltages below are in V:

| $V_{DD}$ (V) | $10\ \mathrm{k}\Omega$ ($\lambda=0$) | $10\ \mathrm{k}\Omega$ (Table 2.1 $\lambda$) | $30\ \mathrm{k}\Omega$ ($\lambda=0$) | $30\ \mathrm{k}\Omega$ (Table 2.1 $\lambda$) |
|---|---:|---:|---:|---:|
| 0.8000 | 0 | 0 | 0 | 0 |
| 1.0000 | 0.1119 | 0.1252 | 0.3358 | 0.3607 |
| 1.4963 | 0.6030 | 0.5965 | 1.3084 | 1.2890 |
| 1.8000 | 0.6030 | 0.6403 | 1.5528 | 1.5292 |
| 2.2053 | 0.6030 | 0.7007 | 1.8090 | 1.7598 |
| 2.4000 | 0.6030 | 0.7306 | 1.8090 | 1.8303 |
| 3.0000 | 0.6030 | 0.8259 | 1.8090 | 2.0537 |

![Supply-to-output transfer curves for two load resistances](/q/R233/solution-transfer.svg)

**Common mistake:** Applying the simple saturation mirror ratio to $M_3$ while it is in triode, or assuming the high-$V_{DD}$ segment stays strictly flat when Table 2.1 $\lambda$ is included. Always verify $V_{SD3}\ge u$ and state whether $\lambda$ is neglected.
