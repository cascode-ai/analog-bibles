# 详细步骤 - R321

**思路：** 栅极串联 $R_G$ 后，栅极不再是交流地，而成为第三个活动节点，经 $C_{GS}$ 与源极耦合、经 $C_{GD}$ 与漏极耦合。在源极 S、栅极 G 和输出端 D 分别列写基尔霍夫电流定律（KCL）方程，以 $v_{gs}$ 作为中间主未知量逐步消元，导出二阶传递函数，并用 $C_{GD} = 0$ 与 $R_G = 0$ 两种极限情况检验结果。

### 第 1 步 — 小信号模型

<!-- diagram: diagram-01.cir -->

将 $M_1$ 的源极、栅极和漏极（输出端）分别记为 S、G 和 D。$R_S$ 接在输入端 $V_{in}$ 与 S 之间，$R_D$ 接在 D 与交流地（$V_{DD}$）之间，$R_G$ 接在 G 与交流地（$V_b$）之间；$C_{GS}$ 跨接于 G 与 S 之间，$C_{GD}$ 跨接于 G 与 D 之间；受控沟道电流 $g_mv_{gs} = g_m(V_G - V_S)$ 从 D 流向 S（因 $\lambda = \gamma = 0$，故无 $r_O$ 和 $g_{mb}$）。

### 第 2 步 — 三个节点的 KCL 方程

令 $v_{gs} = V_G - V_S$，对流入每个节点的电流求和为零：

$$\frac{V_{in} - V_S}{R_S} + (V_G - V_S)C_{GS}s + g_m(V_G - V_S) = 0 , \qquad (1)$$

$$-\frac{V_G}{R_G} + (V_S - V_G)C_{GS}s + (V_{out} - V_G)C_{GD}s = 0 , \qquad (2)$$

$$-\frac{V_{out}}{R_D} + (V_G - V_{out})C_{GD}s - g_m(V_G - V_S) = 0 . \qquad (3)$$

### 第 3 步 — 用 $v_{gs}$ 表示 $V_S$ 和 $V_G$

由式 (1) 得 $V_{in} - V_S = -R_S(g_m + C_{GS}s)\,v_{gs}$，因此

$$V_S = V_{in} + R_S(g_m + C_{GS}s)\,v_{gs},$$

再利用 $V_G = V_S + v_{gs}$：

$$V_G = V_{in} + a\,v_{gs}, \qquad a \equiv 1 + g_mR_S + R_SC_{GS}s. \qquad (4)$$

### 第 4 步 — 利用节点 G 和 D 建立 $V_G$ 与 $v_{gs}$ 的关系

将 $V_S - V_G = -v_{gs}$ 代入式 (2) 和式 (3) 并整理：

$$V_G\left(\frac{1}{R_G} + C_{GD}s\right) = -C_{GS}s\,v_{gs} + C_{GD}s\,V_{out}\quad\Longrightarrow\quad V_{out} = \frac{V_G(1 + R_GC_{GD}s) + R_GC_{GS}s\,v_{gs}}{R_GC_{GD}s}, \qquad (5)$$

$$V_{out}(1 + R_DC_{GD}s) = R_D\left(C_{GD}s\,V_G - g_mv_{gs}\right). \qquad (6)$$

把式 (5) 代入式 (6)，两边同乘以 $R_GC_{GD}s$：

$$\left[V_G(1 + R_GC_{GD}s) + R_GC_{GS}s\,v_{gs}\right](1 + R_DC_{GD}s) = R_GR_DC_{GD}s\left(C_{GD}s\,V_G - g_mv_{gs}\right).$$

将 $V_G$ 项移至左边（其中 $s^2$ 项相消），$v_{gs}$ 项移至右边：

$$(1 + R_GC_{GD}s)(1 + R_DC_{GD}s) - R_GR_DC_{GD}^2s^2 = 1 + (R_G + R_D)C_{GD}s \equiv P ,$$

$$Q \equiv R_Gs\left[C_{GS}(1 + R_DC_{GD}s) + g_mR_DC_{GD}\right],$$

$$P\,V_G = -Q\,v_{gs}. \qquad (7)$$

### 第 5 步 — 求解 $v_{gs}$

将式 (4) 代入式 (7)：

$$
\begin{aligned}
P\,(V_{in} + a\,v_{gs}) &= -Q\,v_{gs}\\
v_{gs}(aP + Q) &= -P\,V_{in}\\
v_{gs} &= -\frac{P}{aP + Q}\,V_{in}.
\end{aligned}
$$

### 第 6 步 — 求解输出电压与传递函数

由式 (6) 并代入式 (7) 的 $V_G = -Qv_{gs}/P$：

$$V_{out} = \frac{R_D}{1 + R_DC_{GD}s}\left(-\frac{QC_{GD}s}{P} - g_m\right)v_{gs} = \frac{-R_D\,(QC_{GD}s + g_mP)}{P(1 + R_DC_{GD}s)}\,v_{gs}.$$

代入 $v_{gs}$ 后因子 $P$ 约去：

$$\frac{V_{out}}{V_{in}} = \frac{R_D\,(QC_{GD}s + g_mP)}{(aP + Q)(1 + R_DC_{GD}s)}.$$

对分子提取公因式：

$$
\begin{aligned}
QC_{GD}s + g_mP &= R_GC_{GS}C_{GD}s^2(1 + R_DC_{GD}s) + g_mR_GR_DC_{GD}^2s^2 + g_m\left[1 + (R_G + R_D)C_{GD}s\right]\\
&= R_GC_{GS}C_{GD}s^2(1 + R_DC_{GD}s) + g_m(1 + R_GC_{GD}s)(1 + R_DC_{GD}s)\\
&= (1 + R_DC_{GD}s)\left[g_m(1 + R_GC_{GD}s) + R_GC_{GS}C_{GD}s^2\right],
\end{aligned}
$$

与分母中的 $(1 + R_DC_{GD}s)$ 相约得：

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D\left(1 + R_GC_{GD}s + \dfrac{R_GC_{GS}C_{GD}}{g_m}s^2\right)}{aP + Q}.$$

展开分母多项式：

$$
\begin{aligned}
aP + Q &= (1 + g_mR_S + R_SC_{GS}s)\left[1 + (R_G + R_D)C_{GD}s\right] + R_GC_{GS}s + g_mR_GR_DC_{GD}s + R_GR_DC_{GS}C_{GD}s^2\\
&= (1 + g_mR_S) + b_1s + b_2s^2,
\end{aligned}
$$

$$
\begin{aligned}
b_1 &= (1 + g_mR_S)(R_G + R_D)C_{GD} + R_SC_{GS} + R_GC_{GS} + g_mR_GR_DC_{GD}\\
&= (R_S + R_G)C_{GS} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD},\\
b_2 &= R_S(R_G + R_D)C_{GS}C_{GD} + R_GR_DC_{GS}C_{GD} = (R_DR_G + R_DR_S + R_GR_S)\,C_{GS}C_{GD}.
\end{aligned}
$$

### 第 7 步 — 极限验证与物理解读

- 直流增益（$s = 0$）：$g_mR_D/(1 + g_mR_S)$，对应 $R_S$ 与源极输入电阻 $1/g_m$ 分压后的标准共栅级增益。
- $C_{GD} = 0$ 极限：分子为 $g_mR_D$，分母为 $1 + g_mR_S + (R_S + R_G)C_{GS}s$，得 $\dfrac{V_{out}}{V_{in}} = \dfrac{g_mR_D}{1 + g_mR_S + (R_S + R_G)C_{GS}s}$，$R_G$ 直接串联入对 $C_{GS}$ 充电的等效电阻，使输入极点频率降低。
- $R_G = 0$ 极限：分子为 $g_mR_D$，分母化为 $(1 + g_mR_S + R_SC_{GS}s)(1 + R_DC_{GD}s)$，退化为输入极点与输出极点相互隔离的理想共栅级。
- 极点：由 $(1 + g_mR_S) + b_1s + b_2s^2 = 0$ 决定；两极点相距较远时主极点近似为 $\omega_{p1} \approx (1 + g_mR_S)/b_1$。注意 $R_G$ 在 $b_1$ 中引入了类密勒放大项 $g_mR_DR_GC_{GD}$，因为栅极不再固定于交流地，$C_{GD}$ 经 $R_G$ 耦合了放大后的漏极摆幅。
- 零点：两个零点为 $R_GC_{GS}C_{GD}s^2 + g_mR_GC_{GD}s + g_m = 0$ 的根；两根之和为 $-g_m/C_{GS} < 0$、两根之积为 $g_m/(R_GC_{GS}C_{GD}) > 0$，故二者均位于左半平面（实根或共轭复根），并在 $R_G \to 0$ 时移向无穷远。

### 结果

$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D\left(1 + R_GC_{GD}s + \dfrac{R_GC_{GS}C_{GD}}{g_m}s^2\right)}{1 + g_mR_S + b_1s + b_2s^2}$$

$$b_1 = (R_S + R_G)C_{GS} + \left[R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)\right]C_{GD}, \qquad b_2 = (R_DR_G + R_DR_S + R_GR_S)\,C_{GS}C_{GD}.$$

低频增益为 $g_mR_D/(1 + g_mR_S)$；系统含两个极点及两个由 $R_G$ 产生的左半平面零点。

**常见错误：** 把栅极直接当作交流地而忽略 $R_G$。加入 $R_G$ 后栅极电压浮动，$C_{GS}$ 经 $R_S + R_G$ 充放电，且 $C_{GD}$ 将漏极摆幅反馈到栅极，改变极点并产生两个有限零点。

**常见错误：** 把 $C_{GD}$ 当作输出端接地电容而写出一阶传递函数。由于 $R_G \neq 0$，$C_{GD}$ 与 $C_{GS}$ 在栅极节点耦合，传递函数分子分母均为二阶。

**常见错误：** 把直流增益误写为 $g_mR_D$。源极串联电阻 $R_S$ 与源端输入阻抗 $1/g_m$ 分压，直流增益应为 $g_mR_D/(1 + g_mR_S)$。
