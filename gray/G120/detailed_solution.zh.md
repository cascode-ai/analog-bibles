# 详细步骤 - G120

从图上看，最小负载对应的是：过静态工作点的负载线恰好与 0.2 W 双曲线相切；更小的 $R_L$ 会使负载线更陡并穿过该双曲线上方。由于直线负载线与等功耗双曲线的切点恰好位于负载线中点，因此相切条件就是中点处功耗等于 0.2 W。由此解出 $R_L$，再检查切点是否在饱和限制和基极驱动极限所允许的可达范围内。

### 第 1 步 — $Q_1$ 的负载线

在 $R_1=R_2=0$ 且所有器件面积相等的条件下（忽略电流镜 $Q_2$、$Q_3$ 的基极电流），流过 $Q_2$ 的偏置电流为

$$
I_Q=\frac{V_{CC}-V_{BE(\text{on})}}{R_3}=\frac{15\ \mathrm V-0.7\ \mathrm V}{5\ \mathrm{k\Omega}}=2.86\ \mathrm{mA}.
$$

$Q_1$ 集电极接 $+V_{CC}$、发射极接 $V_o$，故 $V_{ce1}=V_{CC}-V_o$。在输出节点列 KCL 并忽略 $Q_1$ 的基极电流（取 $I_{c1}\approx I_{e1}$，对 $\beta_F=100$ 误差仅约 1%），得 $I_{c1}=I_Q+V_o/R_L$。消去 $V_o$ 即得 $Q_1$ 的负载线：

$$
V_{ce1}=V_{CC}-(I_{c1}-I_Q)R_L,
$$

这是一条过静态工作点 $Q\,(15\ \mathrm V,\ 2.86\ \mathrm{mA})$ 的直线，截距为

$$
V_0=V_{CC}+I_QR_L,\qquad I_0=I_Q+\frac{V_{CC}}{R_L}.
$$

### 第 2 步 — 相切条件

沿任意直线负载线 $\frac{V_{ce1}}{V_0}+\frac{I_{c1}}{I_0}=1$，乘积 $I_{c1}V_{ce1}$ 在中点 $(V_0/2,\ I_0/2)$ 处取最大值 $V_0I_0/4$，此时负载线与双曲线斜率相等而相切。令该峰值等于允许的最大瞬时功耗：

$$
P_{\max}=\frac{V_0I_0}{4}=\frac{(V_{CC}+I_QR_L)^2}{4R_L}=0.2\ \mathrm W.
$$

展开得到关于 $R_L$ 的二次方程：

$$
I_Q^2R_L^2+\left(2V_{CC}I_Q-4P_{\max}\right)R_L+V_{CC}^2=0,
$$
$$
(8.18\times10^{-6}\ \mathrm{A^2})R_L^2-(0.7142\ \mathrm W)R_L+225\ \mathrm{V^2}=0,
$$

用未舍入的 $I_Q=2.86\ \mathrm{mA}$ 求根，得 $R_L=316.2\ \Omega\approx316\ \Omega$ 与 $R_L\approx87.0\ \mathrm{k\Omega}$。（若在 KCL 中保留 $I_{e1}=\frac{\beta_F+1}{\beta_F}I_{c1}=1.01I_{c1}$，较小根仅略移至 $312.7\ \Omega\approx313\ \Omega$。）

### 第 3 步 — 选根并检查可达性

对较大的根（$R_L\approx87.0\ \mathrm{k\Omega}$），中点位于 $V_0/2\approx131.9\ \mathrm V$，即 $V_o=V_{CC}-V_0/2\approx-117\ \mathrm V$，远超 $Q_2$ 饱和所限定的 $-V_{CC}+V_{CE(\text{sat})}=-14.8\ \mathrm V$。在可达段（$V_o\ge-14.8\ \mathrm V$、$V_{ce1}\le29.8\ \mathrm V$）上，功耗在 $V_o=-14.8\ \mathrm V$ 处最大，仅约 $80\ \mathrm{mW}$（即便 $R_L\to\infty$，最大功耗也仅为 $29.8\ \mathrm V\times2.86\ \mathrm{mA}\approx85\ \mathrm{mW}$）。因此 $87.0\ \mathrm{k\Omega}$ 这一根无意义。

对 $R_L=316.2\ \Omega$：

$$
V_0=15\ \mathrm V+(2.86\ \mathrm{mA})(316.2\ \Omega)=15.90\ \mathrm V,\qquad I_0=2.86\ \mathrm{mA}+\frac{15\ \mathrm V}{316.2\ \Omega}=50.30\ \mathrm{mA}.
$$

切点（中点）为 $V_{ce1}=7.95\ \mathrm V$、$I_{c1}=25.15\ \mathrm{mA}\approx25.2\ \mathrm{mA}$（$V_o=+7.05\ \mathrm V$）。该电流在驱动上限 $\beta_F(0.3\ \mathrm{mA})=30\ \mathrm{mA}$ 之内，$V_o$ 也在饱和边界（$-14.8\ \mathrm V\le V_o\le+14.8\ \mathrm V$）之内，所以该点确实可达，$Q_1$ 的瞬时功耗确实会触及 $0.2\ \mathrm W$。

最小允许负载为 **$R_L\approx316\ \Omega$**。任何更小的 $R_L$ 都会得到一条过 $Q$ 点且更陡的负载线，其可达段必然穿过 $0.2\ \mathrm W$ 双曲线上方：当 $262.5\ \Omega\le R_L<316\ \Omega$ 时，中点本身仍在 $I_{c1}\le30\ \mathrm{mA}$ 内且高于 $0.2\ \mathrm W$；当 $R_L<262.5\ \Omega$ 时，中点虽然超出 $30\ \mathrm{mA}$ 驱动极限，但 $30\ \mathrm{mA}$ 以内的可达段仍已穿过 $0.2\ \mathrm W$ 双曲线上方（在 $I_{c1}=25.2\ \mathrm{mA}$ 处即已超过 $0.2\ \mathrm W$，到 $R_L=0$ 时可达 $0.45\ \mathrm W$）。若忽略 $I_Q$（取 $P_{\max}=V_{CC}^2/(4R_L)$），会得到较粗略的 $281\ \Omega$。
