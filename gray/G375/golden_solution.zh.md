# 参考答案 - G375

$\overline{i_i^2} \approx 1.31\times10^{-18}\ \mathrm{A^2}$，即 $i_{i,\mathrm{rms}} \approx 1.14\ \mathrm{nA}$；其中约 87% 来自闪烁噪声（86% 来自 $M_1$ 本身，另有约 1% 来自 $M_2$，经 $\overline{v_{ia}^2}/R_F^2$ 折算），其余几乎全部（约 13%）来自 10-kΩ 反馈电阻。（若将所有电阻视为无噪声，则 $i_{i,\mathrm{rms}} \approx 1.07\ \mathrm{nA}$。）

- $g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(194\ \mu\mathrm{A/V^2})(100)(100\ \mu\mathrm{A})} = 1.97\ \mathrm{mS}$，每个共源级电压增益为 $A_1 = g_m(5\ \mathrm{k\Omega}) = 9.85$，三级无载总增益为 $A = A_1^3 \approx 955$。
- 电流源驱动的电压并联反馈（仅等效输入噪声电流起作用；$R_L/(A R_F) \approx 5.2\times10^{-4} \ll 1$）：
  $$\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F}$$
  其中 $\overline{i_{ia}^2}/\Delta f = 0$（无栅极电流，忽略器件电容）。
- 基本放大器折算到 $M_1$ 栅极的电压噪声谱密度 $\overline{v_{ia}^2}/\Delta f$：
  - 热噪声：$4kT\left[\frac{2}{3g_m} + \frac{1}{g_m^2(5\ \mathrm{k\Omega})} + \frac{2}{3g_m A_1^2} + \dots\right] \approx 4kT(338.4 + 51.5 + 3.5 + 0.5)\ \Omega \approx 4kT(394\ \Omega)$。
  - 闪烁噪声：$M_1$ 贡献 $\frac{K_f}{WLC_{ox}f} = \frac{3\times10^{-24}\ \mathrm{F\cdot V^2}}{(100\ \mu\mathrm{m^2})(4.31\ \mathrm{fF/\mu m^2})f} = \frac{6.96\times10^{-12}\ \mathrm{V^2}}{f}$，加上经 $A_1^2 = 97.0$ 折算的 $M_2$ 贡献（约 1.0%），共 $\frac{7.03\times10^{-12}\ \mathrm{V^2}}{f}$。
- 等效输入噪声电流谱密度：
  $$\frac{\overline{i_i^2}}{\Delta f} = 1.66\times10^{-24}\ \mathrm{A^2/Hz} + 6.54\times10^{-26}\ \mathrm{A^2/Hz} + \frac{7.03\times10^{-20}\ \mathrm{A^2}}{f} = 1.725\times10^{-24}\ \mathrm{A^2/Hz} + \frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}.$$
- 在 0.01 Hz–100 kHz 内积分：白噪声 $(1.725\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 1.725\times10^{-19}\ \mathrm{A^2}$；闪烁噪声 $(7.033\times10^{-20}\ \mathrm{A^2})\ln(10^5/0.01) = (7.033\times10^{-20})(16.12) = 1.134\times10^{-18}\ \mathrm{A^2}$。总和 $\overline{i_i^2} = 1.31\times10^{-18}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 1.14\ \mathrm{nA}$。

## 评分说明

- +2：有效值在 1.05–1.25 nA 范围内，且包含 $M_1$ 闪烁噪声经 $\overline{v_{ia}^2}/R_F^2$ 的折算、$\ln(10^7)$ 对数积分以及反馈电阻热噪声 $4kT/R_F$。
- +1：结果偏差在 20% 以内（例如对小项的处理不同）或存在轻微疏漏。其余全部正确但漏算反馈电阻噪声（约 1.07 nA）给 +1。由于题干的噪声模型仅显式列出 MOS 器件噪声源，若答案同时给出无噪声电阻结果（约 1.07 nA）和计入电阻热噪声的结果（约 1.14 nA）并分别清晰标注，则无论将哪一个标为最终答案均给 +2，不按骑墙扣分。
- 0：漏算闪烁噪声（约 0.41–0.42 nA），或整体框架正确但存在明显算术错误。
- −2（将错误结论当作确定结果）：声称 MOS 输入级的等效输入噪声电流为零、把电压噪声乘以而非除以 $R_F^2$、将闪烁噪声按白噪声积分，或最终结果偏差超过 3 倍。
