# 详细步骤 - R322

**思路：** 栅极串联 $R_G$ 后，栅极成为经 $R_G$ 接交流地、经 $C_{GD}$ 接漏极的独立节点，会随输出电压摆动。在源极、栅极和漏极列写基尔霍夫电流定律（KCL）方程，先求出栅极电压与源极负反馈沟道电流，再在漏极消元得到带一个零点的二阶传递函数，最后用 $R_G = 0$ 极限与主极点时间常数检验结果。

### 第 1 步 — 小信号模型

<!-- diagram: diagram-01.cir -->

将 $M_1$ 的源极、栅极和漏极（输出端）分别记为 S、G 和 D。$R_S$ 接在输入端 $V_{in}$ 与 S 之间，$R_D$ 接在 D 与交流地（$V_{DD}$）之间，$R_G$ 接在 G 与交流地（$V_b$）之间；$C_{GD}$ 跨接于 G 与 D 之间，$C_{DB}$ 跨接于 D 与接地的衬底之间；受控沟道电流 $g_m(V_G - V_S)$ 从 D 流向 S（$\lambda = \gamma = 0$）。由于本题忽略 $C_{GS}$，源极节点 S 为纯电阻节点。

### 第 2 步 — 三个节点的 KCL 方程

对流入每个节点的电流求和为零：

$$\frac{V_{in} - V_S}{R_S} + g_m(V_G - V_S) = 0 , \qquad (1)$$

$$-\frac{V_G}{R_G} + (V_{out} - V_G)C_{GD}s = 0 , \qquad (2)$$

$$-\frac{V_{out}}{R_D} - V_{out}C_{DB}s + (V_G - V_{out})C_{GD}s - g_m(V_G - V_S) = 0 . \qquad (3)$$

### 第 3 步 — 由节点 G 求栅极电压

由式 (2) 解出 $V_G$：

$$
\begin{aligned}
V_G\left(\frac{1}{R_G} + C_{GD}s\right) &= C_{GD}s\,V_{out}\\
V_G &= \frac{R_GC_{GD}s}{1 + R_GC_{GD}s}\,V_{out},
\end{aligned}
$$

这是从输出端到栅极的 RC 高通分压关系。

### 第 4 步 — 由节点 S 求沟道电流

将式 (1) 两边同乘以 $R_S$：

$$
\begin{aligned}
V_{in} - V_S + g_mR_S(V_G - V_S) &= 0\\
V_S(1 + g_mR_S) &= V_{in} + g_mR_SV_G ,
\end{aligned}
$$

$$V_G - V_S = \frac{V_G(1 + g_mR_S) - V_{in} - g_mR_SV_G}{1 + g_mR_S} = \frac{V_G - V_{in}}{1 + g_mR_S},$$

因此沟道电流为

$$g_m(V_G - V_S) = G_m'(V_G - V_{in}), \qquad G_m' \equiv \frac{g_m}{1 + g_mR_S} .$$

源极电阻 $R_S$ 产生源极负反馈，$V_{in}$ 与 $V_G$ 均通过等效跨导 $G_m'$ 控制漏极电流。

### 第 5 步 — 在节点 D 消元求解

将沟道电流代入式 (3) 并合并 $V_{out}$ 项：

$$V_{out}\left[\frac{1}{R_D} + (C_{DB} + C_{GD})s\right] = V_G\left(C_{GD}s - G_m'\right) + G_m'V_{in}.$$

代入第 3 步的 $V_G$，两边同乘以 $(1 + R_GC_{GD}s)$：

$$V_{out}\left\{\left[\frac{1}{R_D} + (C_{DB} + C_{GD})s\right](1 + R_GC_{GD}s) - R_GC_{GD}s\left(C_{GD}s - G_m'\right)\right\} = G_m'(1 + R_GC_{GD}s)V_{in}.$$

展开花括号后 $R_GC_{GD}^2s^2$ 项相消：

$$
\begin{aligned}
\{\cdots\} &= \frac{1}{R_D} + \frac{R_GC_{GD}}{R_D}s + (C_{DB} + C_{GD})s + R_GC_{GD}(C_{DB} + C_{GD})s^2 - R_GC_{GD}^2s^2 + G_m'R_GC_{GD}s\\
&= \frac{1}{R_D}\left\{1 + \left[R_DC_{DB} + (R_D + R_G + G_m'R_GR_D)C_{GD}\right]s + R_DR_GC_{GD}C_{DB}s^2\right\}.
\end{aligned}
$$

因此

$$\frac{V_{out}}{V_{in}} = \frac{G_m'R_D\,(1 + R_GC_{GD}s)}{1 + \left[R_DC_{DB} + (R_D + R_G + G_m'R_GR_D)C_{GD}\right]s + R_DR_GC_{GD}C_{DB}s^2}.$$

### 第 6 步 — 化为标准形式

分子与分母同乘以 $(1 + g_mR_S)$，利用 $G_m'(1 + g_mR_S) = g_m$ 及

$$(1 + g_mR_S)(R_D + R_G) + g_mR_GR_D = R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S) ,$$

即得

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D(1 + R_GC_{GD}s)}{(1 + g_mR_S) + b_1s + (1 + g_mR_S)R_DR_GC_{GD}C_{DB}s^2},$$

$$b_1 = (1 + g_mR_S)R_DC_{DB} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD}.$$

### 第 7 步 — 极限验证与物理解读

- 直流增益（$s = 0$）：$g_mR_D/(1 + g_mR_S)$，即含源极电阻 $R_S$ 的标准共栅级直流增益。
- $R_G = 0$ 极限：零点移向无穷远，分母化为 $(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]$，得 $\dfrac{V_{out}}{V_{in}} = \dfrac{g_mR_D}{(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]}$，退化为栅极交流接地时 $C_{GD}$ 与 $C_{DB}$ 直接并联的单一输出极点。
- 零点：$s_z = -1/(R_GC_{GD})$，位于左半平面；在该复频率处，输出端经 $C_{GD}$–$R_G$ 反馈支路的等效对地导纳发散（等效阻抗为零，而输入等效诺顿驱动电流 $G_m'V_{in}$ 保持有限），使输出电压被钳为零。
- 主极点：当两极点相距较远时，$\omega_{p1} \approx (1 + g_mR_S)/b_1$，即

$$\omega_{p1} \approx \frac{1}{R_DC_{DB} + \left[R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G\right]C_{GD}} .$$

令 $V_{in}=0$，栅到漏的低频增益为 $-g_mR_D/(1+g_mR_S)$，故 $R_GC_{GD}$ 在上式中乘以密勒因子 $1+g_mR_D/(1+g_mR_S)$。增大 $R_G$ 会降低上述主极点估计值，同时也会降低零点频率 $1/(R_GC_{GD})$。只有当第二极点和零点频率都远高于主极点频率时，才能用 $\omega_{p1}$ 估算半功率带宽。零点靠近主极点时，分子幅值的增加会抵消部分衰减，带宽未必下降。此时令 $H=V_{out}/V_{in}$，用完整传递函数求解 $|H(j\omega)|^2=|H(0)|^2/2$。

### 结果

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D(1 + R_GC_{GD}s)}{(1 + g_mR_S) + b_1s + (1 + g_mR_S)R_DR_GC_{GD}C_{DB}s^2},$$

$$b_1 = (1 + g_mR_S)R_DC_{DB} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD}.$$

- 直流增益为 $g_mR_D/(1 + g_mR_S)$；含两个极点及一个位于 $s = -1/(R_GC_{GD})$ 的左半平面零点。
- 当 $R_G = 0$ 时化为 $g_mR_D/\{(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]\}$。

**常见错误：** 把栅极当作交流地而认为 $R_G$ 无影响。通过 $R_G$，$C_{GD}$ 将输出摆幅耦合回栅极并调制沟道电流，使电路变为二阶并拉低主极点。

**常见错误：** 把零点误判在右半平面。该零点位于负实轴 $s = -1/(R_GC_{GD}) < 0$（左半平面）。

**常见错误：** 漏计 $R_S$ 与源端输入阻抗 $1/g_m$ 的分压而将直流增益误写为 $g_mR_D$。
