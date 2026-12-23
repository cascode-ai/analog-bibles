$\overline{V_{n,out}^2} \approx 3.20\times10^{-15}\ \mathrm{V^2/Hz}$，即 $\sqrt{\overline{V_{n,out}^2}} \approx 56.6\ \mathrm{nV/\sqrt{Hz}}$。
- 小信号参数：$g_{m3} = g_{m4} = \sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})} = 0.620\ \mathrm{mS}$，$g_{m5} = 4.45g_{m4} = 2.76\ \mathrm{mS}$。$300\ \mathrm{K}$ 时 $V_T = kT/q = 25.85\ \mathrm{mV}$，$|I_{D5}| = 4.45\times50\ \mu\mathrm{A} = 222.5\ \mu\mathrm{A}$：$Q_1$、$Q_2$ 为 $r = V_T/50\ \mu\mathrm{A} = 517\ \Omega$；$Q_3$ 为 $r_3 = V_T/222.5\ \mu\mathrm{A} = 116\ \Omega$（用 $222\ \mu\mathrm{A}$ 同样得 $116\ \Omega$）。
- 理想运放构成负反馈（$R_1 + r > r$，环路增益 $T = A_1 g_{m4} R_1 > 0$）迫使 $v_X = v_Y$。设 $g \equiv -g_{m4}v_g$ 为 $M_3$/$M_4$ 由栅极驱动的共同电流，$i_3$、$i_4$ 为它们的噪声电流，$v_{R1}$ 为 $R_1$ 的噪声：$(g + i_3)r = (g + i_4)(R_1 + r) + v_{R1}$，所以 $g = [i_3r - i_4(R_1 + r) - v_{R1}]/R_1$。
- $M_5$ 流过 $Kg + i_5$（$K = 4.45$）：$v_{out} = (R_2 + r_3)(Kg + i_5) + v_{R2}$。
- $\overline{v_{out}^2} = (R_2 + r_3)^2\left[K^2(r/R_1)^2\overline{i_3^2} + K^2((R_1 + r)/R_1)^2\overline{i_4^2} + K^2\,4kT/R_1 + \overline{i_5^2}\right] + 4kTR_2$，其中 $\overline{i_{3,4}^2} = 4kT\gamma g_{m4} = 6.84\times10^{-24}\ \mathrm{A^2/Hz}$，$\overline{i_5^2} = 4kT\gamma g_{m5} = 3.05\times10^{-23}\ \mathrm{A^2/Hz}$。
- 各项贡献（按未舍入中间值计算）：$R_1$ $38.3$，$M_4$ $37.4$，$M_3$ $12.7$，$M_5$ $11.7$，$R_2$ $5.8\ \mathrm{nV/\sqrt{Hz}}$；方和根（root-sum-square）$\approx 56.6\ \mathrm{nV/\sqrt{Hz}}$。（若忽略双极型晶体管的电阻，结果将 $\approx 44.8\ \mathrm{nV/\sqrt{Hz}} \approx 45\ \mathrm{nV/\sqrt{Hz}}$。）

## 评分说明

+2：结果在 $50\text{–}62\ \mathrm{nV/\sqrt{Hz}}$（等价于 $2.5\text{–}3.8\times10^{-15}\ \mathrm{V^2/Hz}$）范围内，且正确体现 $M_3$、$M_4$ 和 $R_1$ 的噪声经环路并乘以电流镜比例 $K \approx 4.45$ 传递到输出端，同时 $M_5$ 和 $R_2$ 在输出端直接叠加。+1：环路结构正确，但某一项贡献的权重有误（不包括在环路耦合项上漏乘电流镜比例 $K$），或违背题意忽略了双极型晶体管的小信号电阻（得到 $\approx 45\ \mathrm{nV/\sqrt{Hz}}$）。0：建模和方程建立正确，但因算术计算失误导致结果落在容差范围之外。−2（作为事实断言）：环路耦合噪声（$M_3$、$M_4$ 和 $R_1$）未乘以电流镜比例，或忽略环路（把 PMOS 栅极当作交流地，从而只有 $M_5$ 和 $R_2$ 有贡献，约 $13\ \mathrm{nV/\sqrt{Hz}}$），或因错误的传递函数导致结果偏差超过 2 倍。
