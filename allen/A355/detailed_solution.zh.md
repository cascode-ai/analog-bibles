# 详细步骤 - A355

[图 1] 所示放大器是工作在饱和区、带漏极电阻 $R_D$ 的 NMOS 共源级。在低频下栅极输入阻抗可视为无穷大（因此等效输入噪声电流为零），漏极节点处存在两个不相关的热噪声源：MOSFET 的沟道热噪声和电阻 $R_D$ 的热噪声。将两者均表示为从漏极到地的噪声电流谱密度，按均方功率相加，再除以 $g_m^2$，即得等效输入噪声电压谱密度（也就是在栅极上产生相同输出噪声所需的电压噪声）。

### 第 1 步 — 跨导

作为放大器，NMOS 工作于饱和区；因题目未给出 $\lambda$，计算 $g_m$ 时忽略沟道长度调制。由 $W/L = 150\ \mu\mathrm{m}/10\ \mu\mathrm{m} = 15$、$K'_N = 25\ \mu\mathrm{A/V^2}$ 和 $I_D = 20\ \mu\mathrm{A}$ 得：

$$
g_m^2 = 2K'_N\frac{W}{L}I_D = 2(25\ \mu\mathrm{A/V^2})(15)(20\ \mu\mathrm{A}) = 1.50\times10^{-8}\ \mathrm{S^2},
$$

$$
g_m = \sqrt{1.50\times10^{-8}\ \mathrm{S^2}} \approx 122.47\ \mu\mathrm{S} \approx 122.5\ \mu\mathrm{S}.
$$

### 第 2 步 — 漏极处的噪声电流

在单位带宽内（$\Delta f = 1\ \mathrm{Hz}$），MOSFET 的沟道热噪声（忽略衬底效应）和接在漏极与交流地 $V_{DD}$ 之间的电阻 $R_D$ 的热噪声均建模为独立的漏极到地电流源：

$$
\frac{\overline{i_{n,M}^2}}{\Delta f} = \frac{8kT}{3}g_m,\qquad \frac{\overline{i_{n,R}^2}}{\Delta f} = \frac{4kT}{R_D}.
$$

两路噪声电流共同流入同一小信号输出电阻 $R_{out} = R_D \parallel r_{ds}$，在输出端产生的总噪声电压谱密度为：

$$
\frac{\overline{v_{n,out}^2}}{\Delta f} = \left(\frac{8kT}{3}g_m + \frac{4kT}{R_D}\right)(R_D \parallel r_{ds})^2.
$$

由于小信号电压增益幅值为 $|A_v| = g_m(R_D \parallel r_{ds})$，将输出噪声折算到栅极输入端时，因子 $(R_D \parallel r_{ds})^2$ 恰好消去。

### 第 3 步 — 折算到输入端

将 $\overline{v_{n,out}^2}/\Delta f$ 除以 $|A_v|^2$（等价于将漏极总噪声电流谱密度除以 $g_m^2$）：

$$
\frac{\overline{e_{eq}^2}}{\Delta f} = \frac{8kT}{3g_m} + \frac{4kT}{g_m^2 R_D}.
$$

取 $k = 1.380649\times10^{-23}\ \mathrm{J/K}$，在 $T = 300\ \mathrm{K}$ 时 $kT = 4.1419\times10^{-21}\ \mathrm{J}$，$8kT/3 = 1.1045\times10^{-20}\ \mathrm{J}$，$4kT = 1.6568\times10^{-20}\ \mathrm{J}$。用未舍入的中间值计算各项：

$$
\frac{8kT}{3g_m} = \frac{1.1045\times10^{-20}\ \mathrm{J}}{122.47\ \mu\mathrm{S}} \approx 9.02\times10^{-17}\ \mathrm{V^2/Hz},
$$

$$
\frac{4kT}{g_m^2 R_D} = \frac{1.6568\times10^{-20}\ \mathrm{J}}{(1.50\times10^{-8}\ \mathrm{S^2})(100\ \mathrm{k\Omega})} \approx 1.10\times10^{-17}\ \mathrm{V^2/Hz}.
$$

（若取三位有效数字 $k = 1.38\times10^{-23}\ \mathrm{J/K}$，即 $kT = 4.14\times10^{-21}\ \mathrm{J}$，则两项分别为 $9.01\times10^{-17}\ \mathrm{V^2/Hz}$ 与 $1.10\times10^{-17}\ \mathrm{V^2/Hz}$，下方的总结果保留三位有效数字后完全相同。）

### 第 4 步 — 总等效输入噪声电压

对未舍入的谱密度求和：

$$
\frac{\overline{e_{eq}^2}}{\Delta f} = 9.018\times10^{-17} + 1.105\times10^{-17} \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz},
$$

$$
e_{eq} = \sqrt{\frac{\overline{e_{eq}^2}}{\Delta f}} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}.
$$

合理性检查：MOSFET 单独贡献 $9.50\ \mathrm{nV/\sqrt{Hz}}$，而 $R_D$ 自身的热噪声（$\sqrt{4kTR_D} \approx 40.7\ \mathrm{nV/\sqrt{Hz}}$）折算到输入端后，其均方根电压被因子 $g_m R_D \approx 12.25$ 缩小（噪声功率被 $(g_m R_D)^2 = 150$ 缩小）至 $3.32\ \mathrm{nV/\sqrt{Hz}}$。因此，$R_D$ 使噪声功率相对仅含 MOSFET 时增加 $\frac{3}{2g_m R_D} \approx 12.2\%$（占总等效输入噪声功率的 $10.9\%$）。
