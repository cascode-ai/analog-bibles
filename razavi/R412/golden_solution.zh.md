$A_v \approx +3.2$（精确节点分析为 3.23，二端口分析为 3.27），$R_{out} \approx 0.11\ \mathrm{k\Omega}$（114 Ω），均已计入体效应（body effect）和 λ；理想值 $1 + R_2/R_1$ 为 4.08。

- 偏置：$R_2$ 中没有电流，$V_{out} = V_B = 0.5\ \mathrm{mA} \times 0.973\ \mathrm{k\Omega} = 0.487$ V = $V_{SB1}$。$g_{m1} = g_{m2} = 3.66$ mS，$g_{mb1} = g_{m1}\cdot 0.45/(2\sqrt{1.387}) = 0.70$ mS（$\eta = 0.191$）；$r_{O1} = r_{O2} = 20\ \mathrm{k\Omega}$，$r_{O3} = r_{O4} = 10\ \mathrm{k\Omega}$。
- 电压串联反馈（series–shunt feedback），$\beta = R_1/(R_1+R_2) = 0.245$。
- 开环：$M_1$ 由 $R_{deg} = R_1\parallel R_2 = 0.735\ \mathrm{k\Omega}$ 提供源极负反馈（source degeneration）：$G_{m1} = g_{m1}/[1 + (g_{m1}+g_{mb1})R_{deg} + R_{deg}/r_{O1}] = 0.863$ mS；节点 A：$r_{O3}$ 与从 $M_1$ 看进去的 $R_{d1} = 84.8\ \mathrm{k\Omega}$ 并联，得 $R_A = 8.95\ \mathrm{k\Omega}$ → $A_1 = -7.72$；输出端：$R_L = r_{O2}\parallel r_{O4}\parallel(R_1+R_2) = 2.49\ \mathrm{k\Omega}$ → $A_2 = -9.11$；$A_{v,open} = 70.4$。
- 环路增益（loop gain）$T = \beta(1+\eta)A_{v,open} = 0.245 \times 1.191 \times 70.4 = 20.5$ → $A_v = 70.4/21.5 = 3.27$；$R_{out} = 2.49\ \mathrm{k\Omega}/21.5 = 116\ \Omega$。精确值：3.23，114 Ω。
- 不计体效应时：≈ 3.83–3.88 和 ≈ 120–122 Ω（精确值 3.83、120 Ω；二端口分析 3.88、122 Ω）。若 $\lambda = 0$，开环增益（open-loop gain）将为无穷大：增益 $\to 4.08/(1+\eta) = 3.43$，$R_{out} \to 0$，因此必须保留 $\lambda$。

## 评分说明

+2：计入 $M_1$ 的体效应和有限输出电阻，得到增益 3.1–3.35 且 $R_{out}$ 为 100–130 Ω。+1：忽略体效应（增益 ≈ 3.8–3.9，$R_{out}$ ≈ 115–125 Ω）而其余正确；仅在源极负反馈中计入 $g_{mb1}$ 而采用普通二端口公式 $A/(1+\beta A)$ ≈ 3.86–3.87、$R_{out}$ ≈ 137 Ω 也给 +1。0：方法正确但有一项结果偏差超过约 20%，或假设 $\lambda = 0$ 并给出相应极限结果。-2（作为结论断言）：给出反相增益、增益大于 $1 + R_2/R_1$、认为反馈会增大 $R_{out}$、将反馈系数取为 $R_2/(R_1+R_2)$，或误判 $M_2$。
