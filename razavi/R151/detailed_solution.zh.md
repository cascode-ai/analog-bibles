# 详细步骤 - R151

### 第 1 步 — 直流偏置与差分半电路

两输入栅极的直流共模为 $V_{in,CM}=1.3\ \mathrm{V}$，尾管栅极为 $V_b=1\ \mathrm{V}$。在平衡直流工作点，记 $I_D=I_{D1}=I_{D2}$、$u=V_{in,CM}-V_P-V_{TH1}$、$d=V_X-V_P$，其中 $V_X=V_Y=V_{DD}-R_DI_D$。由表 2.1（$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$t_{ox}=9\ \mathrm{nm}$），$C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$，得 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$，故三个器件的 $\beta=\mu_n C_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$。按标准 CMOS 接法将所有 NMOS 衬底接地，有
$$
V_{TH1}(V_P)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right),\qquad
V_{TH3}=V_{TH0}.
$$

采用带沟道长度调制的连续平方律近似。对过驱动电压为 $U$、漏源电压为 $D\ge0$ 的器件，令 $I(U,D)=\beta F(U,D)(1+\lambda D)$，其中
$$
F(U,D)=
\begin{cases}
0,& U\le0,\\
UD-D^2/2,&0\le D<U,\ U>0,\\
U^2/2,& D\ge U>0.
\end{cases}
$$
两个导通区使用同一乘子，使电流及其一阶导数在 $D=U$ 处相接。尾管过驱动电压为 $u_3=V_b-V_{TH0}=0.300\ \mathrm{V}$。联立源极节点 KCL 和负载压降：
$$
I_D=I(u,d)=\tfrac12 I(u_3,V_P),\qquad V_{DD}=V_P+d+R_DI_D .
$$

由对称性，差分小信号下 $P$ 为交流地。体效应改变直流阈值。由于 $v_{bs}=0$，小信号体端跨导不产生电流。每个半电路都是带 $R_D$ 负载的共源级。

<!-- diagram: diagram-01.cir -->

输入和输出按相同支路顺序取差，得到 $A_v=-g_{m1}/(1/R_D+g_{ds1})$。在直流工作点求导，导通的输入对满足
$$
\begin{aligned}
g_{m1}&=\beta\min(d,u)(1+\lambda d),\\
g_{ds1}&=\beta\big[\max(u-d,0)(1+\lambda d)+\lambda F(u,d)\big].
\end{aligned}
$$
当 $V_{DD}=0$ 时，$V_P=d=I_D=0$，故 $g_{m1}=0$。

### 第 2 步 — 求两个电源电压分界点

在尾管的饱和边界，取 $V_P=u_3$，由 $I(u,d)=I(u_3,u_3)/2$ 求 $d$。代入 $\lambda=0.1\ \mathrm{V^{-1}}$，得 $d\approx0.1390\ \mathrm{V}<u\approx0.2340\ \mathrm{V}$，输入对仍在线性区。该边界约为 $0.4390\ \mathrm{V}+(0.3105\ \mathrm{mA})R_D$。

在输入对的饱和边界取 $d=u$，由 $I(u,u)=I(u_3,V_P)/2$ 求 $V_P$，得 $V_P\approx0.3172\ \mathrm{V}>u_3$，符合尾管已饱和的条件。此时 $I_D\approx0.3111\ \mathrm{mA}$，$V_P+d=V_{in,CM}-V_{TH1}\approx0.5304\ \mathrm{V}$。转折点约为 $0.5304\ \mathrm{V}+(0.3111\ \mathrm{mA})R_D$。按此模型，$R_D\lesssim7.94\ \mathrm{k}\Omega$ 时可在 3 V 以内到达。

### 第 3 步 — 计算扫描区间的增益

取 $R_D=2\ \mathrm{k}\Omega$、$V_{DD}=0.8\ \mathrm{V}$，由直流方程得到 $V_P\approx0.1967\ \mathrm{V}$、$I_D\approx0.2710\ \mathrm{mA}$、$d\approx0.0612\ \mathrm{V}$。此时 $d<u\approx0.359\ \mathrm{V}$ 且 $V_P<u_3$，三个器件均在线性区。代入第 1 步的增益公式得
$$
|A_v|\approx\frac{0.826\ \mathrm{mS}}{0.500\ \mathrm{mS}+4.040\ \mathrm{mS}}\approx0.182 .
$$
该负载下尾管和输入对的饱和边界分别约为 1.060 V 和 1.153 V，增益连续通过两个分界点。在输入对饱和边界和 3 V 处，增益幅值分别约为 5.50 和 6.03。负载为 10 kΩ 时，尾管饱和边界也高于 3 V，且 3 V 处的增益幅值约为 0.209。

### 第 4 步 — 忽略沟道长度调制的近似的平台

令偏置方程中的 $\lambda=0$。尾管饱和后，$I_D=\beta u_3^2/4=0.3015\ \mathrm{mA}$。输入对饱和时，$u=\sqrt{2I_D/\beta}\approx0.212\ \mathrm{V}$，$g_{m1}=\beta u\approx2.84\ \mathrm{mS}$。由体效应方程求得 $V_P\approx0.318\ \mathrm{V}$、$V_{TH1}\approx0.770\ \mathrm{V}$。该近似下，饱和区 $g_{ds1}=0$，故超过 $0.530\ \mathrm{V}+(0.3015\ \mathrm{mA})R_D$ 时，增益幅值恒为 $(2.84\ \mathrm{mS})R_D$。只对输出电阻作一阶修正时，可用 $r_o\approx1/(\lambda I_D)\approx33\ \mathrm{k}\Omega$。图中曲线采用第 1 步含 $\lambda$ 的直流及小信号方程。

![两种示例负载下的差分增益幅值随电源电压的变化](/q/R151/solution-gain.zh.svg)
