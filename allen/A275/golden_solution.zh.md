$\Phi_M \approx 84^\circ$（$84.1^\circ$）。

- 设 M6 工作在饱和区（忽略沟道长度调制效应），$g_{m6} = \sqrt{2K'_P(W/L)_6 I_6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})} \approx 1.51\ \mathrm{mS}$（$1.510\ \mathrm{mS}$）。
- 输出极点与右半平面零点（采用未舍入的 $g_{m6}$ 计算）：
  - $|p_2| = g_{m6}/C_L \approx 7.55\times 10^7\ \mathrm{rad/s} \implies f_{p2} = |p_2|/(2\pi) \approx 12.0\ \mathrm{MHz}$（$12.02\ \mathrm{MHz}$）。
  - $z = g_{m6}/C_c \approx 3.02\times 10^8\ \mathrm{rad/s} \implies f_z = z/(2\pi) \approx 48.1\ \mathrm{MHz}$（$48.06\ \mathrm{MHz}$）。
- 直流增益很大时，主极点在 $f_u = 1\ \mathrm{MHz}$ 处贡献 $-90^\circ$，右半平面零点产生相位滞后（$-\arctan(f_u/f_z)$）：
  $\Phi_M = 90^\circ - \arctan(1/12.02) - \arctan(1/48.06) = 90^\circ - 4.76^\circ - 1.19^\circ \approx 84.1^\circ$（$\approx 84^\circ$；若用舍入值 $12.0\ \mathrm{MHz}$ 和 $48.1\ \mathrm{MHz}$ 计算则为 $84.0^\circ$）。
- （在该运放自身的标称 $\mathrm{GB} = g_{m1}/(2\pi C_c) \approx 7.1\ \mathrm{MHz}$ 处，用同一相位公式计算给出约 $51^\circ$。）

## 评分说明

+2：结果在 83–85° 内，得到 $f_{p2} = |p_2|/(2\pi) \approx 12.0\ \mathrm{MHz}$ 与右半平面零点 $f_z = z/(2\pi) \approx 48.1\ \mathrm{MHz}$，且将右半平面零点计为相位滞后（在明确给出 1 MHz 处答案的前提下，额外注明该运放自身 $\mathrm{GB} \approx 7.1\ \mathrm{MHz}$ 处约 $51^\circ$ 亦可）。+1：漏计右半平面零点（$\approx 85.2^\circ$），或在相位滞后符号正确的前提下出现轻微计算/舍入笔误。0：极点和零点频率正确（$f_{p2} \approx 12\ \mathrm{MHz}$、$f_z \approx 48\ \mathrm{MHz}$），但仅在其他频率而非题给 1 MHz 处求相位裕度（例如仅在 7.1 MHz 处给出约 $51^\circ$）；或相位裕度公式正确但在 $g_{m6}$ 计算中出现非概念性错误。−2（作为事实断言）：将右半平面零点计为相位超前（$\approx 86.4^\circ$），或因混淆 $\mathrm{rad/s}$ 与 $\mathrm{Hz}$（漏除 $2\pi$）而将 $p_2$ 置于 75.5 MHz（给出约 $89^\circ$）。
