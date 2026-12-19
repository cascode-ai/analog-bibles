# 详细解答 - G039

### 1. 纵向基区宽度与发射区面积

图 2.36(a) 的剖面显示 $p$ 型发射区、$n$ 型外延基区和 $p$ 型衬底集电区。从俯视图估算纵向注入面积，在发射区的外矩形（约 $90\ \mu\mathrm m$ 乘 $75\ \mu\mathrm m$）内扣除中央基极接触区（约 $30\ \mu\mathrm m$ 乘 $55\ \mu\mathrm m$），得 $A\approx5100\ \mu\mathrm m^2=5.1\times10^{-5}\ \mathrm{cm^2}$。

取图 2.17 的外延层背景掺杂浓度 $N_D=10^{15}\ \mathrm{cm^{-3}}$、$p$ 型扩散结深 3 μm，并采用该工艺的名义外延层厚度 17 μm。忽略耗尽层宽度，基区从发射区底面延伸至外延层–衬底结，宽度为 $W_B=t_{\mathrm{epi}}-x_j=14\ \mu\mathrm m$。均匀基区的单位面积施主数（基区 Gummel 数）为

$$
Q_B=N_DW_B=(10^{15}\ \mathrm{cm^{-3}})(14\times10^{-4}\ \mathrm{cm})=1.4\times10^{12}\ \mathrm{cm^{-2}}.
$$

### 2. 饱和电流与正向渡越时间

采用低注入、基区复合可忽略、集电结反偏的正向放大模型。过剩空穴浓度从发射侧的 $\Delta p(0)\approx(n_i^2/N_D)e^{V_{EB}/V_T}$ 近似线性降至集电侧的零值，其中 $V_{EB}=V_E-V_B>0$，$V_T$ 为热电压。扩散电流 $I_C\approx qAD_p\Delta p(0)/W_B$ 的指数前因子为 $I_S=qAD_pn_i^2/Q_B$。取室温名义值 $D_p=10\ \mathrm{cm^2/s}$、$n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$，得

$$
I_S=\frac{(1.6\times10^{-19}\ \mathrm C)(5.1\times10^{-5}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(2.25\times10^{20}\ \mathrm{cm^{-6}})}{1.4\times10^{12}\ \mathrm{cm^{-2}}}
\approx1.3\times10^{-14}\ \mathrm A.
$$

三角形浓度分布对应的过剩空穴存储电荷为 $qAW_B\Delta p(0)/2$。用它除以 $I_C$ 可得基区渡越时间，对如此宽的基区，该时间在 $\tau_F$ 中占主导。

$$
\tau_F\approx\frac{W_B^2}{2D_p}=\frac{(14\times10^{-4}\ \mathrm{cm})^2}{2(10\ \mathrm{cm^2/s})}=98\ \mathrm{ns}.
$$

### 3. 发射结电容

估算零偏耗尽层电容。突变结模型中，$\psi_0$ 为有效内建电势，$N_A$、$N_D$ 分别为受主和施主浓度，$\epsilon_{\mathrm{Si}}\approx1.04\times10^{-12}\ \mathrm{F/cm}$。

$$
c_{j0}=\sqrt{\frac{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}}{2\psi_0}},\qquad
N_{\mathrm{eff}}=\frac{N_AN_D}{N_A+N_D},\qquad C_{j0}=\sum_i c_{j0,i}A_i .
$$

单边结的 $N_{\mathrm{eff}}$ 可近似取较轻一侧的掺杂浓度。深度为 $d$、周长为 $P$ 的侧壁，按竖直壁取面积 $Pd$，按四分之一圆柱面取 $Pd\pi/2$。

- 与外延层相接的底面及外侧壁。取 $N_{\mathrm{eff}}\approx10^{15}\ \mathrm{cm^{-3}}$、$\psi_0\approx0.55\ \mathrm V$，得 $c_{j0}\approx1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$。底面贡献为 $(5100\ \mu\mathrm m^2)c_{j0}\approx0.63\ \mathrm{pF}$。外侧壁的 $P=2(90+75)\ \mu\mathrm m$、$d=3\ \mu\mathrm m$，面积为 990–1555 μm²，贡献 0.12–0.19 pF。小计约为 0.75–0.82 pF。
- 与 $n^+$ 基极接触区相接的内边缘。作为进一步估算，取内周长 $2(30+55)\ \mu\mathrm m$、有效深度 2.5 μm、较轻掺杂的 $p$ 型一侧的有效浓度 $10^{17}\ \mathrm{cm^{-3}}$。取相同的有效 $\psi_0$，得 $c_{j0}\approx1.23\times10^{-3}\ \mathrm{pF/\mu m^2}$。估计面积为 425–668 μm²，增加约 0.52–0.82 pF，总计约 1.3–1.6 pF。此修正取决于局部扩散剖面及交叠。若较重掺杂使该结的内建电势更高，单位面积电容将按 $\psi_0^{-1/2}$ 减小，修正项也会减小。

### 4. 集电结电容

$n$ 型外延岛底面与 $p$ 型衬底相接，周边与 $p$ 型隔离扩散相接。由俯视图估得岛的尺寸约为 $143\times128\ \mu\mathrm m^2$。底面两侧掺杂为 $N_A=10^{16}\ \mathrm{cm^{-3}}$、$N_D=10^{15}\ \mathrm{cm^{-3}}$，应用双边结公式得 $N_{\mathrm{eff}}\approx9.1\times10^{14}\ \mathrm{cm^{-3}}$。取 $\psi_0\approx0.52\ \mathrm V$，得 $c_{j0}\approx1.21\times10^{-4}\ \mathrm{pF/\mu m^2}$，因而底面贡献为

$$
C_{\mathrm{bottom}}\approx(143\cdot128\ \mu\mathrm m^2)(1.21\times10^{-4}\ \mathrm{pF/\mu m^2})\approx2.2\ \mathrm{pF}.
$$

在隔离侧壁，取外延层为轻掺杂侧，沿用有效值 $\psi_0\approx0.52\ \mathrm V$，得 $c_{j0}\approx1.26\times10^{-4}\ \mathrm{pF/\mu m^2}$。竖直壁面积为 $2(143+128)(17)\ \mu\mathrm m^2=9214\ \mu\mathrm m^2$，按四分之一圆柱面为约 $14{,}473\ \mu\mathrm m^2$。侧壁增加约 1.17–1.83 pF，故 $C_{\mu0}$ 总计约 3.4–4.0 pF。
