# 参考答案 - A359

$\approx 72.9\ \mu\mathrm{V}$ 均方根值（取整：$\approx 73\ \mu\mathrm{V}$ 均方根值；以 $1/f$ 噪声为主）。

- 饱和区小信号跨导（$g_m = \sqrt{2K'(W/L)I_D}$）：$g_{m1} = g_{m2} = \sqrt{2(120\ \mu\mathrm{A/V^2})(33)(50\ \mu\mathrm{A})} = 629.3\ \mu\mathrm{S} \approx 629\ \mu\mathrm{S}$，$g_{m4} = g_{m5} = \sqrt{2(25\ \mu\mathrm{A/V^2})(160)(125\ \mu\mathrm{A})} = 1000\ \mu\mathrm{S}$，$g_{m10} = g_{m11} = \sqrt{2(120\ \mu\mathrm{A/V^2})(20)(75\ \mu\mathrm{A})} = 600\ \mu\mathrm{S}$。
- 差分短路跨导为 $G_m = g_{m1}$，M1、M2、M4、M5、M10 和 M11 六个互不相关的漏极噪声电流都以近似单位电流增益到达单端输出 $v_{OUT}$（M1 和 M4 经 M6 与 1:1 宽摆幅共源共栅电流镜 M8–M11 镜像至输出；M2 和 M5 经 M7 直接到达输出；M10 经 M8–M11 镜像至输出；M11 经 M9 直接到达输出；折合到输入端时输出负载 $C_L$ 相互抵消）。按题意忽略 M3 和 M6–M9，得：
  $$e_{eq}^2 = 2e_{n1}^2\left[1 + \frac{g_{m4}^2e_{n4}^2}{g_{m1}^2e_{n1}^2} + \frac{g_{m10}^2e_{n10}^2}{g_{m1}^2e_{n1}^2}\right].$$
- $1/f$ 噪声：$g_m^2 e^2 = KF\cdot I_D/(fC_{ox}L^2)$。各管沟长同为 $L = 0.5\ \mu\mathrm{m}$ 时，M4/M5 的比值为 $(0.5\times 125)/(4\times 50) = 0.3125$，M10/M11 的比值为 $75/50 = 1.5$，方括号项为 $1 + 0.3125 + 1.5 = 2.8125$。对 M1（$W_1 = 16.5\ \mu\mathrm{m}$，$L_1 = 0.5\ \mu\mathrm{m}$），$e_{n1}^2(1/f) = 4\times 10^{-28}/[2(24.7\times 10^{-4})(16.5\times 10^{-6})(0.5\times 10^{-6})(120\times 10^{-6})f] = 8.179\times 10^{-11}/f\ \mathrm{V^2/Hz}$（$\approx 8.18\times 10^{-11}/f\ \mathrm{V^2/Hz}$）$\implies$ $e_{eq}^2(1/f) = 2(8.179\times 10^{-11}/f)(2.8125) = 4.601\times 10^{-10}/f \approx 4.60\times 10^{-10}/f\ \mathrm{V^2/Hz}$。
- 热噪声：$T = 300\ \mathrm{K}$ 时（$k = 1.380649\times 10^{-23}\ \mathrm{J/K}$，$kT = 4.142\times 10^{-21}\ \mathrm{J}$），$e_{n1}^2(\text{th}) = 8kT/(3g_{m1}) = 1.755\times 10^{-17}\ \mathrm{V^2/Hz}$（$\approx 1.76\times 10^{-17}\ \mathrm{V^2/Hz}$），方括号项为 $1 + g_{m4}/g_{m1} + g_{m10}/g_{m1} = 1 + 1.589 + 0.953 = 3.543$，得 $e_{eq}^2(\text{th}) = 1.244\times 10^{-16} \approx 1.24\times 10^{-16}\ \mathrm{V^2/Hz}$（$\approx 11.2\ \mathrm{nV/\sqrt{Hz}}$）；转折频率 $f_c = 4.601\times 10^{-10}/(1.244\times 10^{-16}) \approx 3.70\ \mathrm{MHz}$。
- 1 Hz 至 100 kHz 带宽内的均方根噪声：$v_n^2 = (4.601\times 10^{-10})\ln(10^5) + (1.244\times 10^{-16})(10^5 - 1) = 5.297\times 10^{-9} + 1.244\times 10^{-11} = 5.309\times 10^{-9}\ \mathrm{V^2} \implies v_n = 72.9\ \mu\mathrm{V}$ 均方根值（$\approx 73\ \mu\mathrm{V}$ 均方根值；仅计 $1/f$ 噪声时为 $72.8\ \mu\mathrm{V}$）。仅计输入对管 M1/M2 时为 $43.4\ \mu\mathrm{V}$；n 沟道电流镜 M10/M11 占 $1/f$ 噪声功率的 $53.3\%$，是最大的负载噪声源。（若计入有限 $r_o$ 分流及全部 11 只晶体管，结果为 $73.2\ \mu\mathrm{V}$，偏差不到 $0.5\%$。）

## 评分说明

- +2：结果落在 66–80 µV 均方根值范围内，正确计入输入对管（M1/M2）、p 沟道电流源（M4/M5）和底部 n 沟道电流镜管（M10/M11），并对 1 Hz–100 kHz 内的 $1/f$ 噪声作对数积分。在确认或说明 $1/f$ 噪声占主导（$f_c \gg 100\ \mathrm{kHz}$）后，仅由 $1/f$ 噪声求得均方根值（$\approx 72.8\ \mu\mathrm{V}$，误差 $< 0.2\%$）同样可得 +2。
- +1：因某一贡献项轻微算术笔误导致结果落在 60–66 µV 或 80–88 µV，或两组负载中有一组权重算错（但仍计入）。
- 0：仅计入输入对管 M1/M2（$\approx 43.4\ \mu\mathrm{V}$）、漏掉一组负载（漏 M10/M11 得 $\approx 49.8\ \mu\mathrm{V}$；漏 M4/M5 得 $\approx 68.7\ \mu\mathrm{V}$ —— 注意漏算 M4/M5 时数值仍落在 66–80 µV 内，给 +2 前须核实已显式计入 M4/M5），或漏掉差分对称因子 2（$\approx 51.5\ \mu\mathrm{V}$）。
- −2（作为事实断言）：仅计算热噪声（$\approx 3.53\ \mu\mathrm{V}$）、将 $1/f$ 噪声谱密度直接乘以带宽而非 $\ln(f_2/f_1)$、把共源共栅管 M6–M9 当作主导噪声源，或将 p 沟道闪烁噪声常数 $KF_P$ 套用到 n 沟道器件（使结果偏离超过 2 倍，约为 $34.5\ \mu\mathrm{V}$）。
