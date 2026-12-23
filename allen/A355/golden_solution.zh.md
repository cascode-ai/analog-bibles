单位带宽内（$\Delta f = 1\ \mathrm{Hz}$），$\overline{e_{eq}^2}/\Delta f \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz}$，即 $e_{eq} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}$（$\approx 10\ \mathrm{nV/\sqrt{Hz}}$）。

- 饱和区中（求 $g_m$ 时忽略沟道长度调制），$g_m = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(25\ \mu\mathrm{A/V^2})(15)(20\ \mu\mathrm{A})} \approx 122.5\ \mu\mathrm{S}$（$g_m^2 = 1.50\times10^{-8}\ \mathrm{S^2}$ 为精确值；未舍入 $g_m \approx 122.47\ \mu\mathrm{S}$）。
- MOSFET 沟道热噪声（$T = 300\ \mathrm{K}$ 时 $kT \approx 4.142\times10^{-21}\ \mathrm{J}$）：$8kT/(3g_m) = (1.1045\times10^{-20}\ \mathrm{J})/(122.47\ \mu\mathrm{S}) \approx 9.02\times10^{-17}\ \mathrm{V^2/Hz}$（$9.50\ \mathrm{nV/\sqrt{Hz}}$；若取 $k = 1.38\times10^{-23}\ \mathrm{J/K}$ 则为 $9.01\times10^{-17}\ \mathrm{V^2/Hz}$）。
- $R_D$ 热噪声：输出噪声电流谱密度为 $4kT/R_D$，除以 $g_m^2$ 折算到输入端：$4kT/(g_m^2R_D) = (1.6568\times10^{-20}\ \mathrm{J})/[(1.50\times10^{-8}\ \mathrm{S^2})(100\ \mathrm{k\Omega})] \approx 1.10\times10^{-17}\ \mathrm{V^2/Hz}$（$3.32\ \mathrm{nV/\sqrt{Hz}}$）。
- 总计（两噪声源不相关）：$\overline{e_{eq}^2}/\Delta f = 8kT/(3g_m) + 4kT/(g_m^2R_D) \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz} \implies e_{eq} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}$。（有限 $r_{ds}$ 对输出端信号和两路漏极噪声电流的缩放因子相同，因而在结果中消去；低频下栅极输入阻抗趋于无穷大，等效输入噪声电流为零。）

## 评分说明

+2：9.8–10.3 nV/√Hz（或 $\overline{e_{eq}^2}/\Delta f$ 在 $0.96\times10^{-16}$–$1.06\times10^{-16}\ \mathrm{V^2/Hz}$ 内，即 $\approx 1.0\times10^{-16}\ \mathrm{V^2/Hz}$），且正确将 MOSFET 沟道热噪声和 $R_D$ 热噪声均折算到输入端。+1：仅计入 MOSFET 热噪声（≈ 9.5 nV/√Hz 或 $9.0\times10^{-17}\ \mathrm{V^2/Hz}$）而未考虑 $R_D$，或两项噪声源建模均正确但存在轻微数值/舍入笔误。0：计入 $R_D$ 后的输入折算噪声符号表达式正确，但 $g_m$ 的数值误差超过 10%（不含下述将 $W/L$ 误取为 150 的错误）。−2（作为事实断言）：将 $R_D$ 的热噪声电压直接加到输入端而未在功率上除以 $(g_mR_D)^2$（得出 ≈ 41–42 nV/√Hz），将 $(8kT/3)g_m$ 或 $4kTg_m$ 等漏极电流噪声公式未经除以 $g_m^2$ 直接当作电压噪声使用，将 $W/L$ 误取为 150 而非 15，或以 $1/f$ 噪声代替热噪声。
