# 详细步骤 - R240

### 1. 由图确定支路电流

将 $I_{SS}$ 和 $I_1$ 视为理想电流源，采用标准 CMOS 衬底接法（NMOS 衬底接地，PMOS 衬底接 $V_{DD}=3\ \mathrm{V}$），并在本一阶直流偏置计算中忽略沟道长度调制（计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V^{-1}}$、$\lambda_p=0.2\ \mathrm{V^{-1}}$ 仅使上限微移 $+12\ \mathrm{mV}$）。$M_1$ 的漏极直接接 $V_{DD}$。电流源 $I_1$ 独立偏置二极管连接的 $M_3$。采用题给参数的饱和平方律，匹配的 $M_4$ 复制 $I_1$。输出无外接负载时，对输出节点与公共源极 P 分别应用基尔霍夫电流定律，得到 $I_{D2}=I_{D4}=I_1=0.25$ mA，$I_{D1}=I_{SS}-I_{D2}=0.25$ mA。

### 2. 用过驱动电压求上限

由表 2.1（NMOS 与 PMOS 的 `UO` 分别为 $350$ 和 $100\ \mathrm{cm^2/V/s}$，`TOX` $=9\times10^{-9}\ \mathrm{m}$）与 $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$，算得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$，从而 $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.37\ \mu\mathrm{A/V^2}\approx38.4\ \mu\mathrm{A/V^2}$。结合 $(W/L)_{1-4}=50/0.5=100$，令 $k_n=\mu_n C_{ox}(W/L)_2\approx13.4\ \mathrm{mA/V^2}$，$k_p=\mu_p C_{ox}(W/L)_4\approx3.84\ \mathrm{mA/V^2}$。由饱和电流 $I_D=kV_{ov}^2/2$ 得

$$
|V_{ov4}|=\sqrt{\frac{2I_1}{k_p}}\approx0.361\ \mathrm V,\qquad
V_{ov2}=\sqrt{\frac{2I_1}{k_n}}\approx0.193\ \mathrm V.
$$

$M_4$ 的源极与衬底均接 $V_{DD}$，因此没有体效应。由 PMOS 饱和条件得

$$
V_{SD4}=V_{DD}-V_{out}\ge|V_{ov4}|
\quad\Longrightarrow\quad V_{out,\max}=V_{DD}-|V_{ov4}|\approx2.639\ \mathrm V.
$$

### 3. 计入体效应求下限

$M_2$ 的源极比接地衬底高 $V_P$。NMOS 饱和条件给出

$$
V_{DS2}=V_{out}-V_P\ge V_{ov2}
\quad\Longrightarrow\quad V_{out,\min}=V_P+V_{ov2}=V_{in,CM}-V_{TH2}(V_P).
$$

为求 $V_P$，将体效应阈值代入 $V_{GS2}=V_{in,CM}-V_P$。设 $\Phi=2|\phi_F|$、$u=\sqrt{\Phi+V_P}$，即 $V_P=u^2-\Phi$。

$$
\begin{aligned}
V_{TH2}(V_P)&=V_{TH0}+\gamma\left(\sqrt{\Phi+V_P}-\sqrt{\Phi}\right),\\
V_P&=V_{in,CM}-V_{TH2}(V_P)-V_{ov2},\\
u^2+\gamma u&=\Phi+V_{in,CM}-V_{TH0}-V_{ov2}+\gamma\sqrt{\Phi}.
\end{aligned}
$$

代入 $\Phi=0.90$ V、$V_{in,CM}=1.30$ V、$V_{TH0}=0.70$ V、$V_{ov2}\approx0.193$ V、$\gamma=0.45\ \mathrm{V^{1/2}}$，右边为约 1.734 V。取正根 $u\approx1.111\ \mathrm{V^{1/2}}$，得 $V_P\approx0.334$ V、$V_{TH2}\approx0.773$ V，故下限为 0.527 V。$M_1$ 的漏源电压约为 $3-0.334=2.666$ V，高于其过驱动电压。$M_3$ 已导通且为二极管连接，也满足饱和条件。

### 4. 求输出峰峰值

$V_{out,\max}-V_{out,\min}\approx2.639-0.527=2.112$ V。若忽略体效应，$V_{TH2}=0.70$ V，下限变为 0.60 V，而上限仍为 2.639 V，峰峰值约为 2.04 V。
