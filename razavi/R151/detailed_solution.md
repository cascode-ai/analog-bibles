# Detailed solution - R151

### Step 1 — Bias equations and differential half circuit

The gates are biased at $V_{in,CM}=1.3\ \mathrm{V}$ and $V_b=1\ \mathrm{V}$. At the balanced DC operating point, define $I_D=I_{D1}=I_{D2}$, $u=V_{in,CM}-V_P-V_{TH1}$, and $d=V_X-V_P$ with $V_X=V_Y=V_{DD}-R_DI_D$. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$, giving $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\beta=\mu_n C_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$ for all three devices. Adopting the standard CMOS convention that all NMOS bulks are tied to ground gives
$$
V_{TH1}(V_P)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right),\qquad
V_{TH3}=V_{TH0}.
$$

Use the following continuous square-law approximation with channel-length modulation. For a device whose overdrive is $U$ and whose drain–source voltage is $D\ge0$, write $I(U,D)=\beta F(U,D)(1+\lambda D)$, where
$$
F(U,D)=
\begin{cases}
0,& U\le0,\\
UD-D^2/2,&0\le D<U,\ U>0,\\
U^2/2,& D\ge U>0.
\end{cases}
$$
The same multiplier on both conducting branches makes the current and its first derivatives agree at $D=U$. The tail overdrive is $u_3=V_b-V_{TH0}=0.300\ \mathrm{V}$. Solve the source-node KCL and the load drop together:
$$
I_D=I(u,d)=\tfrac12 I(u_3,V_P),\qquad V_{DD}=V_P+d+R_DI_D .
$$

By symmetry a differential perturbation leaves $P$ at AC ground. The body effect sets the DC threshold but adds no signal current because $v_{bs}=0$. Each half is a common-source stage with a load $R_D$.

<!-- diagram: diagram-01.cir -->

Taking output and input differences in the same branch order gives $A_v=-g_{m1}/(1/R_D+g_{ds1})$. Differentiation at the DC bias gives
$$
\begin{aligned}
g_{m1}&=\beta\min(d,u)(1+\lambda d),\\
g_{ds1}&=\beta\big[\max(u-d,0)(1+\lambda d)+\lambda F(u,d)\big]
\end{aligned}
$$
for the conducting input pair. At $V_{DD}=0$ one has $V_P=d=I_D=0$, so $g_{m1}=0$.

### Step 2 — Find the two supply-voltage boundaries

At tail saturation, set $V_P=u_3$ and solve $I(u,d)=I(u_3,u_3)/2$ for $d$. With $\lambda=0.1\ \mathrm{V^{-1}}$, this gives $d\approx0.1390\ \mathrm{V}<u\approx0.2340\ \mathrm{V}$, so the input pair is still in triode. The boundary is approximately $0.4390\ \mathrm{V}+(0.3105\ \mathrm{mA})R_D$.

At input saturation, set $d=u$ and solve $I(u,u)=I(u_3,V_P)/2$ for $V_P$. This gives $V_P\approx0.3172\ \mathrm{V}>u_3$, consistent with a saturated tail. Then $I_D\approx0.3111\ \mathrm{mA}$ and $V_P+d=V_{in,CM}-V_{TH1}\approx0.5304\ \mathrm{V}$. The knee is approximately $0.5304\ \mathrm{V}+(0.3111\ \mathrm{mA})R_D$, reached by 3 V for $R_D\lesssim7.94\ \mathrm{k}\Omega$ under this model.

### Step 3 — Calculate the gain along the sweep

For $R_D=2\ \mathrm{k}\Omega$ and $V_{DD}=0.8\ \mathrm{V}$, the DC equations give $V_P\approx0.1967\ \mathrm{V}$, $I_D\approx0.2710\ \mathrm{mA}$ and $d\approx0.0612\ \mathrm{V}$. Here $d<u\approx0.359\ \mathrm{V}$ and $V_P<u_3$, so all three devices are in triode. Using Step 1,
$$
|A_v|\approx\frac{0.826\ \mathrm{mS}}{0.500\ \mathrm{mS}+4.040\ \mathrm{mS}}\approx0.182 .
$$
The tail and input saturation boundaries for this load are about 1.060 V and 1.153 V. The gain increases continuously through both. It is about 5.50 at the input knee and 6.03 at 3 V. With the 10 kΩ load, even the tail saturation boundary is above 3 V, and the gain magnitude is about 0.209 at 3 V.

### Step 4 — Leading-order plateau

Setting $\lambda=0$ in the bias equations gives $I_D=\beta u_3^2/4=0.3015\ \mathrm{mA}$ once the tail saturates. When the inputs saturate, $u=\sqrt{2I_D/\beta}\approx0.212\ \mathrm{V}$ and $g_{m1}=\beta u\approx2.84\ \mathrm{mS}$. The body-effect equation then gives $V_P\approx0.318\ \mathrm{V}$ and $V_{TH1}\approx0.770\ \mathrm{V}$. In this approximation $g_{ds1}=0$ in saturation and the gain magnitude stays at $(2.84\ \mathrm{mS})R_D$ above $0.530\ \mathrm{V}+(0.3015\ \mathrm{mA})R_D$. Retaining only the leading-order output resistance gives $r_o\approx1/(\lambda I_D)\approx33\ \mathrm{k}\Omega$. The plotted curves use the finite-$\lambda$ DC and small-signal equations in Step 1.

![Differential gain magnitude versus supply voltage for two example loads](/q/R151/solution-gain.svg)
