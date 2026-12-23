# 详细步骤 - A453

单调性要求数字码字增大时输出的变化方向不发生反转（即输出幅值 $|v_{OUT}|$ 不减小，$\Delta|v_{OUT}| \ge 0$）。先由电荷守恒写出输出表达式，再求出最坏主进位跳变（一个大电容取代其余所有较小电容）处的台阶，计入电容失配并得出台阶变为负值的条件。

### 第 1 步 — 用电容比之和表示输出

转换开始时，$C_X$ 两端的复位开关闭合、所有位开关接地，各电容放电完毕，运放反相求和节点处于虚地（$v_- = 0$）。随后复位开关断开，各位 $b_i \in \{0, 1\}$ 将对应电容 $C_i$ 切至 $V_{REF}$（$b_i = 1$）或地（$b_i = 0$）。由虚地节点的电荷守恒得

$$
-\sum_{i=0}^{N-1} b_i C_i V_{REF} - C_X v_{OUT} = 0
\implies
v_{OUT} = -\frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i.
$$

当 $V_{REF} > 0$ 时输出为负值，其幅值为

$$
|v_{OUT}| = \frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i,
\qquad C_i = 2^{N-1-i}C\ (\text{标称值}),
\qquad 1\,\mathrm{LSB} = \frac{C}{C_X}V_{REF} = \frac{V_{REF}}{2^N}.
$$

每个输出电平由不同的二进制加权电容 $C_i$ 组合决定，因此它们之间的失配会改变各个台阶的大小。（仅 $C_X$ 的误差只对所有输出施加相同的正比例因子 $1/C_X$，属于纯增益误差，不会改变任何台阶的正负号。）

### 第 2 步 — MSB 跳变处的台阶

在 MSB 主进位跳变 $0111\ldots1 \to 1000\ldots0$ 处，MSB 电容 $C_0$ 接通而其余较小电容 $C_1, \ldots, C_{N-1}$ 全部断开，输出幅值台阶为

$$
\Delta|v_{OUT}| = \frac{V_{REF}}{C_X}\left(C_0 - \sum_{i=1}^{N-1} C_i\right).
$$

标称情况下 $C_0 = 2^{N-1}C$、$\sum_{i=1}^{N-1} C_i = (2^{N-1}-1)C$，台阶为 $\Delta|v_{OUT}| = (C/C_X)V_{REF} = 1\,\mathrm{LSB}$。设各位电容相对标称值存在最大 $\pm\Delta C/C$ 的相对误差。在最坏情况下，$C_0$ 偏小 $\Delta C/C$、其余较小电容 $C_1, \ldots, C_{N-1}$ 均偏大 $\Delta C/C$：

$$
\Delta|v_{OUT}|
= \frac{V_{REF}}{C_X}\left[2^{N-1}C\left(1-\frac{\Delta C}{C}\right) - (2^{N-1}-1)C\left(1+\frac{\Delta C}{C}\right)\right]
= \left[1 - (2^N - 1)\frac{\Delta C}{C}\right]\,\mathrm{LSB}.
$$

因此 MSB 跳变处的最坏微分非线性为

$$
\mathrm{DNL} = \Delta|v_{OUT}| - 1\,\mathrm{LSB} = -(2^N - 1)\frac{\Delta C}{C}\,\mathrm{LSB}.
$$

其他主进位跳变处的幅值更小；例如在 $0011\ldots1 \to 0100\ldots0$ 处，$\mathrm{DNL} = -(2^{N-1} - 1)\frac{\Delta C}{C}\,\mathrm{LSB}$。

### 第 3 步 — 非单调的条件

当

$$
(2^N - 1)\frac{\Delta C}{C} > 1 \quad (\mathrm{DNL} < -1\,\mathrm{LSB})
$$

时，台阶变为负值（$\Delta|v_{OUT}| < 0$，即码字增大时输出幅值反而减小）。这一符号反转条件 $C_0 < \sum_{i=1}^{N-1} C_i$ 仅取决于二进制加权电容阵列内部的匹配精度，与 $C_X$ 无关。例如电容匹配精度为 $0.2\%$（$\Delta C/C = 0.002$）时，$N = 8$ 仍保持单调（$255 \times 0.002 = 0.51 < 1$），而 $N \ge 9$ 时就可能出现非单调（$511 \times 0.002 = 1.022 > 1$，对应 $\Delta|v_{OUT}| = -0.022\,\mathrm{LSB}$）。

**可能**，该 DAC 可能是非单调的。它的各电平由二进制加权元件构成，因此单调性并不像电阻串 DAC 或温度计编码 DAC 那样由结构保证；只有当电容匹配满足 $(2^N - 1)\Delta C/C \le 1$ 时才能保证最坏情况单调（$\Delta|v_{OUT}| \ge 0$；若要求台阶严格为正，则需 $(2^N - 1)\Delta C/C < 1$）。
