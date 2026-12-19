# 详细解答 - G037

### 1. 纵向结构与外延层掺杂

图 2.36(a) 中，$p$ 型发射区向下方的 $n$ 型外延基区注入空穴，由 $p$ 型衬底收集。按纵向输运模型取发射区底面积。从俯视图将发射区外轮廓近似为 $90\ \mu\mathrm m$ 乘 $75\ \mu\mathrm m$ 的矩形，再减去中央约 $30\ \mu\mathrm m$ 乘 $55\ \mu\mathrm m$ 的 $n^+$ 基极接触区，得 $A\approx5100\ \mu\mathrm m^2=5.1\times10^{-5}\ \mathrm{cm^2}$。忽略耗尽层宽度，取 $p$ 型扩散结深 $x_j=3\ \mu\mathrm m$，则中性基区宽度为 $W_B=t_{\mathrm{epi}}-x_j$。

均匀掺杂的外延层以电子导电为主。取 $q=1.6\times10^{-19}\ \mathrm C$，代入题给迁移率，

$$
N_D=\frac1{q\mu_n\rho}
=\frac1{(1.6\times10^{-19}\ \mathrm C)(800\ \mathrm{cm^2/(V\,s)})(2\ \Omega\,\mathrm{cm})}
=3.91\times10^{15}\ \mathrm{cm^{-3}}.
$$

### 2. 由正向电压求基区宽度

以 $V_{BE}$ 表示正向电压幅值，对本题 $pnp$ 管即 $V_E-V_B$。采用室温估计值 $V_T=kT/q\approx26\ \mathrm{mV}$、$n_i\approx1.5\times10^{10}\ \mathrm{cm^{-3}}$。在正向放大、低注入且基区复合可忽略时，过剩空穴浓度在发射结边缘约为 $(n_i^2/N_D)e^{V_{BE}/V_T}$，在集电结边缘约为零。浓度近似线性，因而 $I_C\approx qAD_p(n_i^2/N_D)e^{V_{BE}/V_T}/W_B$。即使在 560 mV 下，发射结边缘的过剩空穴浓度也约为 $1.3\times10^{14}\ \mathrm{cm^{-3}}$，约占 $N_D$ 的 3%。

定义 $Q_B=N_DW_B$ 为基区单位面积的施主数。由电流关系解得

$$
Q_B=\frac{qAD_pn_i^2}{I_C}e^{V_{BE}/V_T},\qquad
\frac{qAD_pn_i^2}{I_C}
=\frac{(1.6\times10^{-19}\ \mathrm C)(5.1\times10^{-5}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(2.25\times10^{20}\ \mathrm{cm^{-6}})}{10\ \mu\mathrm A}
=1836\ \mathrm{cm^{-2}}.
$$

525 mV 时得 $Q_B\approx1.08\times10^{12}\ \mathrm{cm^{-2}}$，故 $W_B=Q_B/N_D\approx2.76\times10^{-4}\ \mathrm{cm}=2.76\ \mu\mathrm m$，$t_{\mathrm{epi}}=W_B+x_j\approx5.8\ \mu\mathrm m$。

### 3. 夹断电阻的方块电阻

顶部 3 μm 由 $p$ 型覆盖层占据。忽略耗尽层宽度，导电的 $n$ 型外延层厚度为 $W_B$。长度为 $L$、宽度为 $W$ 的导电层电阻为 $\rho L/(WW_B)$，故方块电阻为 $R_\square=\rho/W_B$。525 mV 时得 $(2\ \Omega\,\mathrm{cm})/(2.76\times10^{-4}\ \mathrm{cm})\approx7.2\ \mathrm{k\Omega}/\square$。

| $V_{BE}$ 的幅值 (mV) | $Q_B$ (cm⁻²) | $W_B$ (μm) | $t_{\mathrm{epi}}$ (μm) | $R_\square$ (kΩ/□) |
|---|---|---|---|---|
| 525 | $1.08\times10^{12}$ | 2.8 | 5.8 | 7.2 |
| 560 | $4.15\times10^{12}$ | 10.6 | 13.6 | 1.9 |

在 $I_C$ 固定时，正向电压越高，$Q_B$ 越大，外延层越厚。导电层加厚使方块电阻降低。
