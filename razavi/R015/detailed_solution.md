# Detailed solution - R015

Approach. The gate is driven directly by $V_X$ and the source is grounded, so $V_{GS} = V_X$ throughout. The drain voltage is set by KCL at the drain node, where $I_1$, the $R_1$ current and $I_X$ meet. Find $V_D$ from KCL, use it to decide when $M_1$ leaves saturation, and describe $I_X$ and $g_m$ in each region.

### Step 1 — KCL at the drain

Source and bulk are grounded, so there is no body effect, $V_{TH} = 0.7$ V, and

$$V_{GS} = V_X, \qquad V_{DS} = V_D .$$

At the drain node, $I_1$ and the $R_1$ current $(V_X - V_D)/R_1$ arrive and $I_X$ leaves into $M_1$:

$$I_X = I_1 + \frac{V_X - V_D}{R_1} \quad\Longleftrightarrow\quad V_D = V_X + R_1\,(I_1 - I_X).$$

So $I_X$ can exceed $I_1$: the extra current is supplied by $V_X$ through $R_1$ (then $V_D < V_X$).

### 2. Cutoff and conducting model

Source and bulk are grounded, $V_{GS}=V_X$, $V_{DS}=V_D$. Drain KCL gives $V_D=V_X+R_1(I_1-I_X)$. For $V_X\le0.7\,\mathrm V$, $I_X=g_m=0$ and $V_D=V_X+I_1R_1$. In conduction solve:

$$u=V_X-0.7\,\mathrm V,\quad d=V_D,\quad F=1+\lambda d,\quad \lambda=0.1\,\mathrm{V}^{-1},\quad\beta=\mu_nC_{ox}W/L,$$
$$I_X=I_1+\frac{V_X-d}{R_1}=\begin{cases}\beta u^2F/2,&d\ge u>0,\\
\beta(ud-d^2/2)F,&0<d<u,\end{cases}\quad
g_m=\begin{cases}\beta uF,&d\ge u>0,\\\beta dF,&0<d<u.\end{cases}$$

Solve KCL assuming saturation, then verify $d\ge u$; otherwise solve triode and verify $0<d<u$. Since $F$ depends on drain voltage, saturation current is not exactly parabolic in input and transconductance is not straight; both generally depend on $I_1,R_1$.

### 3. Transition and trends

Set $d=u$ in KCL to obtain the unchanged boundary current and new cubic boundary equation:

$$I_B=I_1+\frac{0.7\,\mathrm V}{R_1},\quad
\frac{\beta}{2}u_B^2(1+\lambda u_B)=I_B,\quad V_{X1}=0.7\,\mathrm V+u_B.$$

If $V_{X1}>3\,\mathrm V$, no triode segment occurs in the sweep. Compare $g_{m,B}=\beta u_B(1+\lambda u_B)$ with $G_1=1/R_1$: greater gives subsequent decrease, less gives increase, equality gives a constant triode segment.

Here $g_m,g_{ds}$ are intrinsic partial derivatives at fixed other terminal biases. Differentiate KCL:

$$G_1=\frac1{R_1},\quad
\frac{dd}{dV_X}=\frac{G_1-g_m}{G_1+g_{ds}},\quad
\frac{dI_X}{dV_X}=\frac{g_m+g_{ds}}{1+R_1g_{ds}}>0.$$

Current increases, with current, transconductance and current slope continuous at $d=u$. Triode transconductance grows with $d$, so the comparison determines its direction toward $G_1$. For a formal large-input extension, drain limit solves $\beta d_\infty(1+\lambda d_\infty)=G_1$, and transconductance and current slope tend to $G_1$; these limits need not be reached at 3 V.

### 4. Example and model limits

Use one illustrative example throughout: $I_1=0.2\,\mathrm{mA}$, $R_1=1\,\mathrm{k\Omega}$, $\beta=2\,\mathrm{mA/V^2}$. With $I_B=0.90000\,\mathrm{mA}$, the cubic gives $u_B=0.90833\,\mathrm V$, hence $V_{X1}=1.60833\,\mathrm V$ and $g_{m,B}=1.98167\,\mathrm{mS}$. Maximum drain voltage is about 1.12472 V, leaving about 1.87528 V from 3 V; plots assume this suffices.

| $V_X$ (V) | $V_D$ (V) | $I_X$ (mA) | $g_m$ (mS) |
|---:|---:|---:|---:|
| 1.50000 | 0.99624 | 0.70376 | 1.75940 |
| 1.60833 | 0.90833 | 0.90000 | 1.98167 |
| 3.00000 | 0.61158 | 2.58842 | 1.29797 |

At 1.5 V, $u=0.8\,\mathrm V$, so $I_X=(2/2)(0.8)^2[1+0.1(0.99624)]=0.70376\,\mathrm{mA}$. KCL gives $d=1.5+1(0.2-0.70376)=0.99624\,\mathrm V>u$, verifying saturation.

Supply compliance requires $V_{DD}-V_D\ge V_{\mathrm{head,min}}$, with minimum headroom set by implementation. Check endpoints, turn-on and interior drain maxima where $g_mR_1=1$; $V_D<V_{DD}$ alone does not guarantee compliance.

**Common mistake:** Capping current at $I_1$. When $V_D<V_X$, the input supplies extra current through $R_1$. The resistor affects drain voltage; gate-to-source voltage remains $V_X$.

![Solution curves](/q/R015/solution-r015.svg)

![Solution curves](/q/R015/solution-r015-gm.svg)
