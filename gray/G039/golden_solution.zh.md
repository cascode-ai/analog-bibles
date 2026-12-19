# 参考答案 - G039

空穴从 $p$ 型发射区沿纵向穿过均匀掺杂的 $n$ 型外延基区，由 $p$ 型衬底收集。发射区底面积取 $A\approx90(75)-30(55)=5100\ \mu\mathrm m^2$，外延层名义厚度取 17 μm，$N_D=10^{15}\ \mathrm{cm^{-3}}$。发射结深度为 3 μm，忽略耗尽层宽度，得 $W_B\approx14\ \mu\mathrm m$，$Q_B=N_DW_B\approx1.4\times10^{12}\ \mathrm{cm^{-2}}$。

- 取室温估计值 $D_p=10\ \mathrm{cm^2/s}$、$n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$，有 $I_S=qAD_pn_i^2/Q_B\approx1.3\times10^{-14}\ \mathrm A$。由基区扩散得 $\tau_F\approx W_B^2/(2D_p)=98\ \mathrm{ns}$。
- 零偏时用突变结的单位面积电容 $c_{j0}=\sqrt{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}/(2\psi_0)}$，将各结面的 $c_{j0}A$ 相加。单边结的 $N_{\mathrm{eff}}$ 取较轻一侧的掺杂浓度，双边结取 $N_{\mathrm{eff}}=N_AN_D/(N_A+N_D)$。侧壁面积按周长乘深度估算，采用四分之一圆柱面时再乘 $\pi/2$。
- 发射区底面与外延层形成的 $C_{je0}\approx0.63\ \mathrm{pF}$（$\psi_0\approx0.55\ \mathrm V$ 时，$c_{j0}\approx1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$）。计入外侧壁为 0.75–0.82 pF。若进一步估算与 $n^+$ 接触区相接的发射结边缘，总计约 1.3–1.6 pF。
- 整个外延岛底面的 $C_{\mu0}\approx2.2\ \mathrm{pF}$（面积为 $143\times128\ \mu\mathrm m^2$，$N_A=10^{16}\ \mathrm{cm^{-3}}$，$\psi_0\approx0.52\ \mathrm V$）。计入隔离侧壁后为约 3.4–4.0 pF。

## 评分说明

四个物理量各占四分之一。

- $I_S$：采用 $Q_B=N_DW_B$、$W_B\approx12\text{–}15\ \mu\mathrm m$，接受 $(0.9\text{–}1.8)\times10^{-14}\ \mathrm A$。
- $\tau_F$：由 $W_B^2/(2D_p)$ 求得，接受 60–130 ns。
- $C_{je0}$：至少计入发射区底面，接受 0.5–1.7 pF。侧壁及与 $n^+$ 基极接触区相接的边缘可作为修正项。
- $C_{\mu0}$：接受 1.8–4.5 pF。可只计整个外延岛底面（约 2.2 pF）；计入隔离侧壁是进一步修正（总计约 3.3–4.1 pF）。仅用发射区下方的面积（约 0.5–0.7 pF）属于结识别错误。

+2：四项均在范围内。+1：四项中三项正确。0：四项中两项正确。−2（当作确定结论给出）：将完整的 17 μm 外延层再加埋层，或用 $npn$ 管基区宽度作为 $W_B$；用 $npn$ 基区的 $D_n$ 算得几纳秒的渡越时间；把 $C_\mu$ 当作发射结电容；或 $I_S$ 错多个数量级。
