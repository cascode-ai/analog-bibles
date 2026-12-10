# Detailed solution - R259

### Set up the current and threshold relations

Assume matched lower and upper pairs ($M_1=M_2$ and $M_3=M_4$), a fixed positive ideal $I_{REF}$, grounded bulks, and $V_{DD}=3\ \mathrm{V}$. Use the Table 2.1 NMOS parameters $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$. Neglect channel-length modulation ($\lambda=0$) in the main first-order square-law derivation; the effect of Table 2.1's $\lambda=0.1\ \mathrm{V}^{-1}$ at high bias is evaluated separately below.

Let $\beta_{12}=\mu_n C_{ox}(W/L)_{1,2}$ and $\beta_{34}=\mu_n C_{ox}(W/L)_{3,4}$ denote the lower and upper pair transconductance factors. Define
$$u_L=\sqrt{2I_{REF}/\beta_{12}},\qquad
u_U=\sqrt{2I_{REF}/\beta_{34}},\qquad X_0=V_{TH0}+u_L.$$
The upper devices have the body-effect threshold $V_{TH}(s)$ at source voltage $s$:
$$V_{TH}(s)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad H(s)=s+V_{TH}(s).$$
With $u$ the overdrive and $d\ge0$ the drain-source voltage, use
$$
F(\beta,u,d)=
\begin{cases}
0,&u\le0,\\
\beta(ud-d^2/2),&0\le d<u,\ u>0,\\
\beta u^2/2,&d\ge u>0.
\end{cases}
$$
Current continuity in the reference and output stacks gives
$$
\begin{aligned}
I_{REF}&=F(\beta_{12},V_X-V_{TH0},V_A)
       =F(\beta_{34},V_b-H(V_A),V_X-V_A),\\
I_{out}&=F(\beta_{12},V_X-V_{TH0},V_B)
       =F(\beta_{34},V_b-H(V_B),V_{DD}-V_B).
\end{aligned}
$$

### Find the usual three branches

Take $u_U<V_{TH0}$ and a sweep in which $M_3$ stays saturated. While $M_4$ is saturated too, the two stacks have the same current balance, hence $V_A=V_B=a$ with $H(a)=V_b-u_U$ and $I_{out}=I_{REF}$. The boundaries are
$$V_{b,\min}=V_{TH0}+u_U,\qquad V_{b,L}=H(u_L)+u_U,\qquad V_{b,H}=X_0+V_{TH}(X_0-u_U).$$

For $V_b\le V_{b,\min}$, even a source at zero cannot leave enough upper overdrive for the requested positive current with both lower and upper devices conducting. At equality, the upper device would require $a=0$, where the lower device carries zero at finite gate voltage. For $V_{b,\min}<V_b<V_{b,L}$ we have $0<a<u_L$, so the lower pair is in triode and $V_X=V_{TH0}+I_{REF}/(\beta_{12}a)+a/2$. It decreases from an ideal divergence as the bias rises. A supply-fed reference source loses compliance before reaching that limit.

The lower pair saturates when $a=u_L$, which gives $V_{b,L}$. Then $V_X=X_0$ and $a$ continues to rise with slope $1/[1+V'_{TH}(a)]$. The upper reference device reaches its triode edge at $X_0-a=u_U$. Substituting $a=X_0-u_U$ gives $V_{b,H}$, above $V_{b,L}$ because $u_U<V_{TH0}$.

Above $V_{b,H}$, use the triode expression $I_{REF}=F(\beta_{34},V_b-H(V_A),X_0-V_A)$ for $M_4$. As $V_b$ increases, $X_0-V_A$ decreases and $V_A$ approaches $X_0$ from below. In this range $V_A\ge X_0-u_U>u_L$, so the lower reference device stays saturated. The output stack can still sustain $I_{REF}$ with $H(V_B)=V_b-u_U$ as long as $M_3$ stays saturated, requiring $V_{DD}\ge V_b-V_{TH}(V_B)$. Also $V_B\ge V_A$ here, so the lower output device is saturated. The transitions join continuously because the square-law triode and saturation expressions have matching first derivatives at their boundary.

In this high-bias region, $V_B$ rises substantially above $V_A$. With $\lambda=0$, $I_{out}$ remains equal to $I_{REF}$; if Table 2.1's $\lambda=0.1\ \mathrm{V}^{-1}$ is retained instead, both lower devices are saturated with the same gate voltage $V_X$, so $I_{out}/I_{REF}=(1+\lambda V_B)/(1+\lambda V_A)>1$. Thus $I_{out}$ rises modestly above $I_{REF}$ as $V_b$ increases past $V_{b,H}$, while the qualitative shapes of $V_X$, $V_A$, and $V_B$ remain unchanged.

If $u_U>V_{TH0}$, the all-saturated interval can disappear. For $V_X<V_{DD}$, with both reference devices in triode, the two stack equations can give $V_B>V_A$ and $I_{out}>I_{REF}$ until the lower reference device saturates. The general equations also apply when the bias is high enough to require the triode law for $M_3$.

### Check one example

Because device sizes and $I_{REF}$ are not specified in the problem, choose the illustrative parameters $\beta_{12}=\beta_{34}=5.36\ \mathrm{mA/V^2}$ and $I_{REF}=0.100\ \mathrm{mA}$ (with $\lambda=0$). Substitution in the overdrive formulas gives $u_L=u_U=0.19317\ \mathrm{V}$ and $X_0=0.89317\ \mathrm{V}$. The three bias edges above are $0.89317$, $1.12992$ and $1.73547\ \mathrm{V}$. At $V_b=0.950\ \mathrm{V}$ the equations give $a=0.04605\ \mathrm{V}<u_L$ and $V_X=1.12818\ \mathrm{V}$. At $2.00\ \mathrm{V}$, the triode reference equation gives $V_A=0.82566\ \mathrm{V}$ and the saturated output equation gives $V_B=0.92571\ \mathrm{V}$. The reference upper drop is $X_0-V_A=0.06751\ \mathrm V$ and is less than $V_b-H(V_A)$, verifying triode.

At the top of the sweep ($V_b=3.00\ \mathrm{V}$), the $\lambda=0$ model gives $V_A=0.87814\ \mathrm{V}$ and $V_B=1.79500\ \mathrm{V}$, with $V_{DD}=3\ \mathrm{V}>V_b-V_{TH}(V_B)\approx1.988\ \mathrm{V}$ so $M_3$ remains saturated. Including Table 2.1's $\lambda=0.1\ \mathrm{V}^{-1}$ shifts the self-consistent solution slightly ($V_X\approx0.885\ \mathrm{V}$, $V_A\approx0.870\ \mathrm{V}$, $V_B\approx1.798\ \mathrm{V}$) and raises $I_{out}$ to about $0.1085\ \mathrm{mA}$ ($+8.5\%$ above $I_{REF}$, matching $(1+\lambda V_B)/(1+\lambda V_A)\approx1.084$).

The plotted example spans $0\le V_b\le3\ \mathrm V$ under the first-order $\lambda=0$ model and marks where the ideal solution requires $V_X>3\ \mathrm V$ (below $V_b\approx0.90322\ \mathrm V$). The omitted portion of the voltage trace diverges to the left of the visible upper edge. The output-current curve starts only where a finite solution exists.

![Example bias sweep with the ideal low-bias limit and device boundaries marked](/q/R259/solution-sweep.svg)
