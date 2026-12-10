# Detailed solution - R245

### 1. Divider below turn-on

Both gates are at X and both sources and bulks are grounded ($V_{SB}=0$, $V_{TH}=0.7$ V). Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, and use the first-order square-law model neglecting channel-length modulation ($\lambda=0$). For $V_X\le V_{TH}=0.7$ V, both transistor currents are zero. The left $R_1$ and $R_2$ form a divider, so $V_X=V_{DD}/a$, where $a=1+R_1/R_2$. The right $R_1$ carries no current, so $V_Y=V_{DD}$. The threshold is reached when $V_{DD}=aV_{TH}=V_{\mathrm{on}}$.

### 2. Node equations above turn-on

$M_2$ is diode-connected and saturated when it conducts. At X, the left $R_1$ current supplies both $R_2$ and $M_2$. For $w=V_X-V_{TH}$,

$$
\frac{V_{DD}-V_X}{R_1}=\frac{V_X}{R_2}+\frac{\beta w^2}{2}
\quad\Longrightarrow\quad
\frac{\beta R_1}{2}w^2+aw=V_{DD}-V_{\mathrm{on}}.
$$

Choose the nonnegative root for the conducting branch. If $M_1$ is saturated, its current equals that of $M_2$, and the right resistor gives $V_Y=V_{DD}-R_1I_{D2}=aV_X$. This solution satisfies $V_{DS1}=V_Y\ge V_X>V_X-V_{TH}$, confirming saturation.

$$
a=1+\frac{R_1}{R_2},\qquad V_{\mathrm{on}}=aV_{TH},
\qquad
V_X=
\begin{cases}
V_{DD}/a,&V_{DD}\le V_{\mathrm{on}},\\[2pt]
V_{TH}+\dfrac{\sqrt{a^2+2\beta R_1(V_{DD}-V_{\mathrm{on}})}-a}{\beta R_1},
&V_{DD}>V_{\mathrm{on}} ,
\end{cases}
\qquad V_Y=aV_X .
$$

### 3. Shape and example

Above turn-on, the quadratic gives $dV_X/dV_{DD}=1/(a+\beta R_1w)$ and $dV_Y/dV_{DD}=a/(a+\beta R_1w)$. At $w=0$ these equal the off-region slopes $1/a$ and 1. Both decrease as $w$ increases. With $\beta=1\ \mathrm{mA/V^2}$, $R_1=10\ \mathrm{k}\Omega$, and $R_2=20\ \mathrm{k}\Omega$ ($\lambda=0$), turn-on is at 1.05 V. At the textbook default 3 V supply, $(V_X,V_Y)\approx(1.192,1.788)$ V. If the turn-on voltage is at or above 3 V, only the two straight segments appear over the illustrative 0–3 V range. Including Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ makes $I_{D1}>I_{D2}$ when $V_Y>V_X$, so $V_X<V_Y<aV_X$ while $M_1$ remains saturated throughout and the qualitative shapes are unchanged.

![Supply sweep of the two node voltages](/q/R245/solution-voltage-sweep.svg)
