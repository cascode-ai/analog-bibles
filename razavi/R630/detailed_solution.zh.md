# 详细步骤 - R630

**思路。** 在振荡边缘摆幅极小，因此每个差分对都处于平衡点，每个晶体管的电流为 $I_{SS}/2$，可以用小信号模型（small-signal model）来分析。于是每级的差分增益为 $g_mR_1$，在其输出节点处有一个极点；三级环形振荡器只有在每级低频增益至少为 2 时才会振荡。用 $I_{SS}$ 表示 $g_m$，这一条件就变成尾电流（tail current）的下限。

### 第 1 步 — 直流工作点与振荡边缘处的小信号模型

先追踪 [图 1] 中的反馈极性：前两处级间连线存在交叉（$X \to G_4$、$Y \to G_3$ 与 $D_3 \to G_6$、$D_4 \to G_5$），而第三级回到第一级的反馈不交叉（$D_5 \to G_1$、$D_6 \to G_2$）。若按“左减右”定义各级差分电压，前两处交叉抵消了前两级的反相，第三级贡献一次净反相；等价地，沿单端信号通路 $M_1 \to M_4 \to M_5$ 追踪（$M_2 \to M_3 \to M_6$ 处于反相），正好经过三级反相共源级构成闭环。无论哪种视角，环路在直流时均呈净负反馈，因此对称平衡状态即为其直流工作点。

在直流平衡点，每个晶体管的电流为 $I_D = I_{SS}/2$，各漏极直流电压均为 $V_D = V_{DD} - (I_{SS}/2)R_1$。由于每个栅极都直接连向前一级的漏极，有 $V_G = V_D$，因而 $V_{DS} = V_{GS} > V_{GS} - V_{TH}$（对 $V_{TH} > 0$ 的增强型管恒成立）。因此 $M_1$–$M_6$ 全部工作在饱和区（假定 $V_{DD}$ 为尾电流源留有足够裕度），在 $\lambda = 0$ 时其小信号跨导为

$$g_m = \sqrt{2\mu_nC_{ox}\frac{W}{L}I_D} = \sqrt{2\mu_nC_{ox}\frac{W}{L}\cdot\frac{I_{SS}}{2}} = \sqrt{\mu_nC_{ox}\frac{W}{L}I_{SS}} .$$

对于纯差分信号，每个尾节点都是交流虚地（virtual ground；共模扰动则被理想尾电流源 $I_{SS}$ 抑制）。按照图中的实际连线，差分半边电路（half circuit）分解为两条互补的三级反相环路：$M_1 \to M_4 \to M_5$（漏极节点 $X$、$D_4$、$D_5$）和 $M_2 \to M_3 \to M_6$（漏极节点 $Y$、$D_3$、$D_6$）。每个共源半边电路的负载为 $R_1$ 与输出节点总电容 $C$（下一级的输入电容加上漏极结电容）：

$$\frac{v_{out}}{v_{in}} = -\frac{g_mR_1}{1 + s/\omega_0}, \qquad \omega_0 = \frac{1}{R_1C}.$$

于是差分环路的行为与由三个这样的反相级（$M_1 \to M_4 \to M_5$）构成的单端环形振荡器相同：

<!-- diagram: diagram-01.cir -->

每个受控源 $g_mv_{gs}$ 从其漏极节点（$X$、$D_4$ 和 $D_5$，即 $M_1$、$M_4$ 和 $M_5$ 的漏极）抽取电流，每个节点都有 $R_1$ 和 $C$ 接到交流地。

### 第 2 步 — 三个相同级的振荡条件

三级半边电路的环路增益（loop gain）为

$$H(s) = -\frac{A_0^3}{(1 + s/\omega_0)^3}, \qquad A_0 = g_mR_1 .$$

三个反相半边级在直流时提供 $180^\circ$ 相移（净负反馈），因此三个极点必须提供另外的 $180^\circ$，每个 $60^\circ$：

$$\tan^{-1}\frac{\omega_{osc}}{\omega_0} = 60^\circ \quad\Longrightarrow\quad \omega_{osc} = \sqrt3\,\omega_0 .$$

此时每级的增益为 $A_0/\sqrt{1 + 3} = A_0/2$，因此环路增益的幅值为 $A_0^3/8$，由 $|H(j\omega_{osc})| \ge 1$ 得

$$\frac{A_0^3}{8} \ge 1 \quad\Longrightarrow\quad A_0 = g_mR_1 \ge 2 .$$

不需要知道节点电容 $C$：它决定的是频率，而不是起振条件。

### 第 3 步 — 最小尾电流

把第 1 步的 $g_m$ 代入 $g_mR_1 \ge 2$ 并两边平方：

$$\sqrt{\mu_nC_{ox}\frac{W}{L}I_{SS}}\;R_1 \ge 2 \quad\Longrightarrow\quad \mu_nC_{ox}\frac{W}{L}I_{SS}R_1^2 \ge 4 \quad\Longrightarrow\quad I_{SS} \ge \frac{4}{\mu_nC_{ox}(W/L)R_1^2} .$$

取 $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$：

$$\frac{4}{134\times10^{-6}\ \mathrm{A/V^2}} = 2.985\times10^4\ \mathrm{V^2/A} \approx 2.99\times10^4\ \mathrm{A\,\Omega^2},$$

因此

$$I_{SS,\min} = \frac{4}{\mu_nC_{ox}(W/L)R_1^2} \approx \frac{2.99\times10^4\ \mathrm{A\,\Omega^2}}{(W/L)\,R_1^2} .$$

**示例。** 当 $W/L = 50$，$R_1 = 1\ \mathrm{k\Omega}$ 时，用未舍入的精确表达式代入计算：

$$I_{SS,\min} = \frac{4}{(134\times10^{-6}\ \mathrm{A/V^2})\times 50\times(10^3\ \Omega)^2} = 5.97\times10^{-4}\ \mathrm{A} \approx 0.60\ \mathrm{mA}.$$

验算：$g_m = \sqrt{(134\ \mu\mathrm{A/V^2})(50)(0.597\ \mathrm{mA})} \approx \sqrt{4.00\times10^{-6}}\ \mathrm{A/V} = 2.00\ \mathrm{mS}$，$g_mR_1 = 2.00\ \mathrm{mS} \times 1\ \mathrm{k\Omega} = 2.00$。✓

### 第 4 步 — 说明

- **电流为何重要。** 级增益通过 $g_m \propto \sqrt{I_{SS}}$ 依赖于偏置。电流低于 $I_{SS,\min}$ 时，各级无法提供 2 的增益，扰动会逐渐消失。
- **沟道长度调制。** 若 $\lambda \neq 0$，负载变为 $R_1 \parallel r_O$，其中 $r_O = 1/(\lambda I_{SS}/2) = 2/(\lambda I_{SS})$，在 $r_O \gg R_1$ 时条件 $g_m(R_1 \parallel r_O) \ge 2$ 需要略大的电流。
- **高于最小值时。** 若 $I_{SS} > I_{SS,\min}$，振荡不断增长，直到各差分对几乎把尾电流完全切换到一侧，每级的差分摆幅趋近 $I_{SS}R_1$。振荡能否**开始**由小信号增益决定，而不是由这一摆幅决定。

### 结果

在振荡边缘，每个晶体管均工作在饱和区且电流为 $I_{SS}/2$，因此 $g_m = \sqrt{\mu_nC_{ox}(W/L)I_{SS}}$。三级环形振荡器需要 $g_mR_1 \ge 2$（在 $\omega_{osc} = \sqrt3\,\omega_0$ 处每级相移 $60^\circ$，环路增益 $A_0^3/8 \ge 1$），由此得到

$$I_{SS,\min} = \frac{4}{\mu_nC_{ox}(W/L)R_1^2} \approx \frac{2.99\times10^4\ \mathrm{A\,\Omega^2}}{(W/L)R_1^2},$$

例如，$W/L = 50$、$R_1 = 1\ \mathrm{k\Omega}$ 时为 $0.597\ \mathrm{mA} \approx 0.60\ \mathrm{mA}$。

**常见错误。** 按一个晶体管承载全部尾电流来计算 $g_m$，得到 $I_{SS} \ge 2/[\mu_nC_{ox}(W/L)R_1^2]$，只有正确值的一半。在振荡边缘，各差分对处于平衡状态，每个器件的电流为 $I_{SS}/2$。

**常见错误。** 要求每级增益为 1（或 $\sqrt2$，或 8）。在 $\sqrt3\,\omega_0$ 处，每个极点都使级增益减半，因此低频增益至少为 2。

**常见错误。** 根据大信号（large-signal）摆幅确定下限（例如要求 $I_{SS}R_1$ 超过某个电压）。正如提示所指出的，起振由平衡点附近的小信号环路增益决定。
