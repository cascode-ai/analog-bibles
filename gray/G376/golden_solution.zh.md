# 参考答案 - G376

采用标准无相关双端口近似时，总等效输入噪声电流为 $\overline{i_i^2} \approx 4.61\times10^{-19}\ \mathrm{A^2}$（即 $i_{i,\mathrm{rms}} \approx 0.68\ \mathrm{nA}$）；采用计及噪声相关性的精确节点分析时为 $4.79\times10^{-19}\ \mathrm{A^2}$（即 $i_{i,\mathrm{rms}} \approx 0.69\ \mathrm{nA}$）。其中白噪声贡献 $\approx 3.32\times10^{-19}\ \mathrm{A^2}$（精确值 $3.43\times10^{-19}\ \mathrm{A^2}$），基极电流闪烁噪声贡献 $\approx 1.29\times10^{-19}\ \mathrm{A^2}$（精确值 $1.37\times10^{-19}\ \mathrm{A^2}$）。

- 第一个晶体管：$I_B = I_C/\beta = 5\ \mu\mathrm{A}$，$g_m = I_C/(kT/q) = 38.46\ \mathrm{mS} \approx 38.5\ \mathrm{mS}$（$1/(2g_m) = 13\ \Omega$，$r_\pi = \beta/g_m = 5.2\ \mathrm{k\Omega}$）。$Q_1$ 的等效输入噪声源为：
  $$\frac{\overline{i_{ia}^2}}{\Delta f} = 2qI_B\left(1 + \frac{f_a}{f}\right) + \frac{2qI_C}{\beta^2} = \left[1.60\times10^{-24}\left(1 + \frac{5000\ \mathrm{Hz}}{f}\right) + 8.0\times10^{-27}\right]\mathrm{A^2/Hz},$$
  $$\frac{\overline{v_{ia}^2}}{\Delta f} \approx 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(313\ \Omega) = 5.20\times10^{-18}\ \mathrm{V^2/Hz}.$$
  后级晶体管及集电极负载电阻的噪声经第一级增益（$|A_{v1}| \approx 95$）或 $\beta$ 折算后可忽略（合计 $< 0.01\%$）。
- 电压并联反馈（环路增益 $T \approx 3.9\times10^5 \gg 1$，忽略 $v_{ia}$ 与 $i_{ia}$ 的相关性）：
  $$\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F} = (1.60\times10^{-24} + 8.0\times10^{-27} + 5.20\times10^{-26} + 1.66\times10^{-24})\ \mathrm{A^2/Hz} + \frac{8.0\times10^{-21}\ \mathrm{A^2}}{f} = 3.32\times10^{-24}\ \mathrm{A^2/Hz} + \frac{8.0\times10^{-21}\ \mathrm{A^2}}{f}.$$
- 在 $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$ 上积分：白噪声 $(3.320\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 3.320\times10^{-19}\ \mathrm{A^2}$；闪烁噪声 $(8.0\times10^{-21}\ \mathrm{A^2})\ln(10^7) = (8.0\times10^{-21}\ \mathrm{A^2})(16.12) = 1.289\times10^{-19}\ \mathrm{A^2}$；总和 $\overline{i_i^2} = 4.61\times10^{-19}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 0.68\ \mathrm{nA}$。
- 精确相关/节点校核：保留 $v_{ia}$ 与 $i_{ia}$ 经 $r_b$ 产生的相关性后，$Q_1$ 基极电流噪声功率乘以 $(1 + r_b/R_F)^2 = (1.03)^2 = 1.061$，且集电极散粒噪声 $i_{nc1}$ 相干叠加为 $(1/\beta + 1/(g_m R_F) + r_b/(\beta R_F))^2$，得 $\overline{i_i^2} = 3.426\times10^{-19} + 1.368\times10^{-19} = 4.794\times10^{-19}\ \mathrm{A^2} \approx 4.79\times10^{-19}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 0.69\ \mathrm{nA}$。

## 评分说明

- +2：有效值在 0.63–0.73 nA 范围内（同时涵盖无相关教材近似值 0.68 nA 与精确相关节点解 0.69 nA），且包含 $Q_1$ 的基极散粒噪声与闪烁噪声、10-kΩ 反馈电阻热噪声 $4kT/R_F$，并将闪烁噪声按 $f_a\ln(f_2/f_1)$ 积分。
- +1：三项主导噪声源（$Q_1$ 基极散粒噪声、按 $\ln(f_2/f_1)$ 积分的 $Q_1$ 基极闪烁噪声，以及 $R_F$ 热噪声）均已计入，但因次要项（如 $2qI_C/\beta^2$ 或 $\overline{v_{ia}^2}/R_F^2$）处理有误或轻微算术失误导致结果落在 0.63–0.73 nA 之外（偏差在 20% 以内）。
- 0：漏算三项主导噪声源之一——例如漏算闪烁噪声（约 0.58 nA）、漏算反馈电阻热噪声（约 0.54–0.56 nA）或漏算基极散粒噪声（约 0.55 nA）——而其余步骤正确。
- −2（将错误结论当作确定结果）：将基极电流噪声乘以 $\beta^2$、将输入噪声电流直接取为 $2qI_C$、将闪烁噪声按白噪声或 $1/f^2$ 积分，或最终结果偏差超过 3 倍。
