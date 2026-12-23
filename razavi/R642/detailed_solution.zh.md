# 详细步骤 - R642

**思路。** 指标 $g_{m3,4}R = 0.5$ 确定了 $M_3$ 和 $M_4$ 在各自流过 $I_T/2$ 时必须具有的跨导（transconductance）；确认直流平衡下的饱和工作区并反解长沟道（$\lambda = 0$）平方律（square law）关系 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$，即可求得 $(W/L)_{3,4}$。

### 第 1 步 — $M_3$–$M_4$ 的作用与所需的跨导

在差模半边电路（half circuit）中（$M_3$–$M_4$ 共源节点为交流虚地，且 $\lambda = 0$），向 $M_3$ 漏极施加 $+v_x$、向 $M_4$ 漏极施加 $-v_x$ 时，有 $v_{gs3} = -v_x$、$i_{d3} = -g_{m3,4}v_x$，因此交叉耦合（cross-coupled）对在每个半边电路中呈现与 $R$ 并联的负电阻 $-1/g_{m3,4}$。将电流从 $M_1$–$M_2$ 导向 $M_3$–$M_4$ 会增大等效负载电阻并降低输出极点 $\omega_p = (1 - g_{m3,4}R)/(RC_L)$，从而向下调谐振荡频率（级电压增益 $g_{m1,2}R_{\text{eff}}$ 随 $I_1$ 从零增大先升高，在 $I_1 = 0.25I_T$ 处达到峰值；若无辅助电流 $I_H$，当 $I_{SS}$ 过小时增益反而下降）。当 $g_{m3,4}R = 0.5 < 1$ 时，即使 $I_1 = I_T$ 净负载仍为正，因此该级不会锁定（latch）：

$$R_{\text{eff}} = R \parallel \left(-\frac{1}{g_{m3,4}}\right) = \frac{R}{1 - g_{m3,4}R} = 2R .$$

取 $R = 546\ \Omega$，所需跨导为

$$g_{m3,4} = \frac{0.5}{R} = \frac{0.5}{546\ \Omega} = 9.158\times10^{-4}\ \mathrm{S} \approx 0.916\ \mathrm{mS}.$$

### 第 2 步 — 工作区判断与由平方律求宽长比

该条件针对全部 $I_T$ 被导向交叉耦合对（$I_1 = I_T$）并在直流平衡下平均分配的情况：

$$I_{D3} = I_{D4} = \frac{I_T}{2} = 0.5\ \mathrm{mA}.$$

直流平衡时（$V_{D3} = V_{D4}$），交叉耦合将每管的栅极接到对管漏极（$V_{G3} = V_{D4} = V_{D3}$ 且 $V_{G4} = V_{D3} = V_{D4}$），故 $V_{DG3} = V_{DG4} = 0 < V_{TH}$（$V_{DS} = V_{GS} > V_{GS} - V_{TH}$）。因此只要电源电压 $V_{DD}$ 为负载压降（$I_DR = 0.273\ \mathrm{V}$）、$V_{GS3,4}$ 以及尾电流支路器件（$M_6$ 与 $I_T$）提供足够裕度，$M_3$ 和 $M_4$ 便处于饱和区。

忽略沟道长度调制（$\lambda = 0$），反解 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ 得

$$\left(\frac{W}{L}\right)_{3,4} = \frac{g_{m3,4}^2}{2\mu_nC_{ox}I_{D3,4}} = \frac{(0.5/R)^2}{2\mu_nC_{ox}(I_T/2)} = \frac{1}{4\mu_nC_{ox}I_TR^2}.$$

保留未舍入的中间值（$g_{m3,4} = 0.5/546\ \mathrm{S}$）代入：

$$
\begin{aligned}
g_{m3,4}^2 &= \left(\frac{0.5}{546\ \Omega}\right)^2 = 8.386\times10^{-7}\ \mathrm{S^2},\\
2\mu_nC_{ox}I_{D3,4} &= 2\,(134\times10^{-6}\ \mathrm{A/V^2})(0.5\times10^{-3}\ \mathrm{A}) = 1.340\times10^{-7}\ \mathrm{A^2/V^2},\\
\left(\frac{W}{L}\right)_{3,4} &= \frac{8.386\times10^{-7}}{1.340\times10^{-7}} = 6.258 \approx 6.26 .
\end{aligned}
$$

取 $L = 0.5\ \mu\mathrm{m}$，对应 $W \approx 3.13\ \mu\mathrm{m}$（约 $3.1\ \mu\mathrm{m}$）。

### 第 3 步 — 由 $M_1$–$M_2$ 按比例验算

$(W/L)_{1,2} = 50/0.5 = 100$、每管流过 $I_{D1,2} = 0.5\ \mathrm{mA}$ 时，

$$g_{m1,2} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 3.661\ \mathrm{mS},$$

因此 $2/g_{m1,2} = 546.4\ \Omega$：题给 $R = 546\ \Omega$ 正是使 $g_{m1,2}R \approx 2$（准确值为 $1.999$）的三位有效数字舍入值。由于在相同电流下 $g_m \propto \sqrt{W/L}$，要得到四分之一的跨导（$g_{m3,4}R = 0.5$ 对比 $g_{m1,2}R = 2$），宽长比需取十六分之一：

$$\left(\frac{W}{L}\right)_{3,4} = \frac{(W/L)_{1,2}}{16} = \frac{100}{16} = 6.25 . \ \checkmark$$

这与 $6.26$ 仅相差 $0.13\%$，差异完全来自将 $546.4\ \Omega$ 舍入为 $546\ \Omega$。

相应的过驱动电压（overdrive voltage）为 $V_{ov3,4} = 2I_{D3,4}/g_{m3,4} = 1\ \mathrm{mA}/(0.9158\ \mathrm{mS}) = 1.09\ \mathrm{V}$，远大于 $M_1$–$M_2$ 的过驱动电压（$V_{ov1,2} = 2I_{D1,2}/g_{m1,2} = 0.273\ \mathrm{V} \approx 0.27\ \mathrm{V}$），决定了全部 $I_T$ 导向 $M_3$–$M_4$ 时的电源裕度要求。

### 结果

$$\left(\frac{W}{L}\right)_{3,4} = \frac{1}{4\mu_nC_{ox}I_TR^2} = \frac{(0.5/546\ \Omega)^2}{2(134\ \mu\mathrm{A/V^2})(0.5\ \mathrm{mA})} \approx 6.26,$$

若采用未舍入的 $R = 2/g_{m1,2} \approx 546.4\ \Omega$ 则为 $6.25$（即 $M_1$–$M_2$ 宽长比的十六分之一），例如取 $L = 0.5\ \mu\mathrm{m}$ 时对应 $W \approx 3.13\ \mu\mathrm{m}$。

**常见错误。** 每个器件都按全部 $I_T = 1\ \mathrm{mA}$ 计算，得到 $(W/L)_{3,4} = 8.386\times10^{-7}/(2.680\times10^{-7}) \approx 3.13$。题目给出的条件是 $M_3$ 和 $M_4$ 各流过 $I_T/2$。

**常见错误。** 使用错误的跨导公式，例如 $g_m = \mu_nC_{ox}(W/L)I_D$ 或漏掉 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ 中的因子 2，或假设一个题目没有给出的过驱动电压。在 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ 中只需要已知的漏极电流。
