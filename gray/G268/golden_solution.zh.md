$i_o/v_s \approx 4.37\ \mathrm{mA/V}$（$= 1/229\ \Omega$），环路传输 $T \approx 6.98$，$R_{in} \approx 34.3\ \mathrm{k\Omega}$，$R_{out} \approx 0.64\ \mathrm{M\Omega}$（$638\ \mathrm{k\Omega}$）。

- 小信号参数：$g_m = I_C/V_T = 38.46\ \mathrm{mS}$，$r_\pi = \beta/g_m = 3.90\ \mathrm{k\Omega}$，$r_o = V_A/I_C = 80\ \mathrm{k\Omega}$。
- 电流串联（串联–串联）反馈观点（集电极接交流地，计算 $a$ 时忽略 $r_o$）：反馈电压 $v_f = R_E i_o$ 在输入回路中与 $v_s$ 相减，误差电压 $v_i = v_s - v_f$ 加在 $r_b + r_\pi + R_E$ 上（在 $r_\pi$ 上分得控制电压 $v_\pi = v_i\,r_\pi/(r_b+r_\pi+R_E)$）；$a = \dfrac{g_m}{1 + (r_b+R_E)/r_\pi} = \dfrac{38.46\ \mathrm{mS}}{1.1026} = 34.88\ \mathrm{mA/V}$，$f = R_E = 200\ \Omega$，$T = af = 6.98$（未舍入为 $6.977$）。
- 闭环跨导：$A = \dfrac{a}{1+T} = \dfrac{34.88\ \mathrm{mA/V}}{7.977} = 4.37\ \mathrm{mA/V}$；等价地，$1/A = R_E + 1/g_m + (r_b+R_E)/\beta = 200 + 26 + 2.67 = 228.7\ \Omega$。
- 输入阻抗：$R_{in} = (1+T)(r_b + r_\pi + R_E) = 7.977 \times 4.30\ \mathrm{k\Omega} = 34.3\ \mathrm{k\Omega} = r_b + r_\pi + (\beta+1)R_E$。
- 输出阻抗：$R_{out} \approx r_o\left(1 + \dfrac{g_mR_E}{1 + (r_b+R_E)/r_\pi}\right) = 80\ \mathrm{k\Omega} \times 7.977 = 638\ \mathrm{k\Omega} \approx 0.64\ \mathrm{M\Omega}$（完整节点分析/布莱克曼定理再计入 $+ R_E\|(r_b+r_\pi) = 191\ \Omega$ 得 $638.3\ \mathrm{k\Omega}$）。
- 若在增益、输入阻抗与回归比方程中一并保留有限的 $r_o = 80\ \mathrm{k\Omega}$，各结果变化均小于 $0.25\%$（$i_o/v_s = 4.37\ \mathrm{mA/V}$，回归比 $\mathcal{R} = 6.96$，$R_{in} = 34.2\ \mathrm{k\Omega}$，$R_{out} = 638.3\ \mathrm{k\Omega}$）。

## 评分说明

共四个待求量（$i_o/v_s$、$T$、$R_{in}$、$R_{out}$）。+2：计入 $r_b$ 且四个量均正确（在 $i_o/v_s$、$T$ 与 $R_{in}$ 中忽略或保留 $r_o$ 均可）：$i_o/v_s$ 在 4.30–4.45 mA/V 内，$T$ 在 6.8–7.2 内（若明确声明忽略 $(r_b+R_E)/r_\pi$ 而写 $T \approx g_m R_E \approx 7.7$，且其余三个量仍在范围内，亦给 +2），$R_{in}$ 在 33.5–35.0 kΩ 内，$R_{out}$ 在 0.60–0.67 MΩ 内。+1：一个量因轻微计算或近似疏漏超出范围（例如未说明近似而取 $T = g_m R_E \approx 7.7$，或将其代入得到 $R_{out} \approx 0.70$ MΩ），或全过程漏计题给的 $r_b = 200$ Ω（从而得到 $i_o/v_s \approx 4.40$ mA/V、$T \approx 7.32$、$R_{in} \approx 34.1$ kΩ、$R_{out} \approx 0.67$ MΩ），但其余反馈或直接小信号分析无误。0：四个量中答对两个。−1：四个量中仅答对一个，或存在多处建模/计算失误但未将忽略反馈的原理性错误作为事实断言。−2（作为事实断言）：写 $R_{in} = r_\pi + R_E$（或 $r_b + r_\pi + R_E$）而漏掉 $(\beta+1)$ 或 $(1+T)$ 因子，写 $R_{out} = r_o$（忽略反馈），或写 $i_o/v_s = g_m$。
