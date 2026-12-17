# 详细步骤 - R327

**思路：** 在题给精确传递函数中令 $C_{GD} = 0$，分别化简分子、$\xi$ 以及分母一次项系数，证明二次分母可精确因式分解为 $(1 + R_SC_{GS}s)(1 + R_DC_{DB}s)$；再回到图 1 电路，将两个极点分别关联到无反向加载的输入节点 $X$ 与输出节点 $V_{out}$，证明两级联部分传递函数之积与之完全恒等。

### 第 1 步 — 在精确传递函数中代入 $C_{GD} = 0$

将 $C_{GD} = 0$ 逐项代入题给表达式：

$$(C_{GD}s - g_m)R_D\Big|_{C_{GD} = 0} = -g_mR_D ,$$

即位于 $s_z = +g_m/C_{GD}$ 的右半平面零点移向无穷远（栅漏之间不再有电容前馈通路）。同时，

$$\xi\Big|_{C_{GD} = 0} = \left(C_{GS}C_{GD} + C_{GS}C_{DB} + C_{GD}C_{DB}\right)\Big|_{C_{GD} = 0} = C_{GS}C_{DB}, \qquad R_SR_D\xi = R_SR_DC_{GS}C_{DB},$$

分母一次项系数简化为

$$\left[R_S(1 + g_mR_D)C_{GD} + R_SC_{GS} + R_D(C_{GD} + C_{DB})\right]\Big|_{C_{GD} = 0} = R_SC_{GS} + R_DC_{DB}.$$

因此

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{-g_mR_D}{R_SR_DC_{GS}C_{DB}s^2 + (R_SC_{GS} + R_DC_{DB})s + 1}.$$

### 第 2 步 — 分母多项式的因式分解

展开输入节点因子与输出节点因子的乘积：

$$
\begin{aligned}
(1 + R_SC_{GS}s)(1 + R_DC_{DB}s) &= 1 + R_DC_{DB}s + R_SC_{GS}s + (R_SC_{GS})(R_DC_{DB})s^2\\
&= R_SR_DC_{GS}C_{DB}s^2 + (R_SC_{GS} + R_DC_{DB})s + 1 ,
\end{aligned}
$$

与第 1 步所得分母逐项相等。由此可将传递函数拆写为两个一阶传递函数的乘积：

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{-g_mR_D}{(1 + R_SC_{GS}s)(1 + R_DC_{DB}s)} = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s},$$

两个精确极点频率分别为 $\omega_{p,\mathrm{in}} = 1/(R_SC_{GS})$ 与 $\omega_{p,\mathrm{out}} = 1/(R_DC_{DB})$。

### 第 3 步 — 由节点极点关联法直接导出两个因子

<!-- diagram: diagram-01.cir -->

在图 1 中令 $C_{GD} = 0$ 后，栅极输入节点 $X$ 与漏极输出节点 $V_{out}$ 之间仅通过单向受控电流源 $g_mV_X$ 相连：

- 输入节点 $X$：节点 $X$ 经 $R_S$ 接 $V_{in}$、经 $C_{GS}$ 接地，且栅极不吸取电流，构成空载 RC 低通网络：

$$\frac{V_{in} - V_X}{R_S} = C_{GS}s\,V_X\quad\Longrightarrow\quad \frac{V_X}{V_{in}}(s) = \frac{1}{1 + R_SC_{GS}s},$$

直接给出与输入节点关联的极点 $1/(R_SC_{GS})$。

- 输出节点 $V_{out}$：$M_1$（$\lambda = 0$）从并联的 $R_D$（接交流地 $V_{DD}$）和 $C_{DB}$ 抽取受控电流 $g_mV_X$：

$$-g_mV_X = \frac{V_{out}}{R_D} + C_{DB}s\,V_{out}\quad\Longrightarrow\quad \frac{V_{out}}{V_X}(s) = \frac{-g_mR_D}{1 + R_DC_{DB}s},$$

直接给出与输出节点关联的极点 $1/(R_DC_{DB})$。将这两个互不加载的部分传递函数相乘：

$$\frac{V_{out}}{V_{in}}(s) = \frac{V_X}{V_{in}}(s)\cdot\frac{V_{out}}{V_X}(s) = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s},$$

与第 2 步代数化简结果完全相同，证毕。

### 第 4 步 — 节点极点关联在此精确成立的物理原因

当 $C_{GD} = 0$ 时，输出端没有任何反馈支路连回栅极节点 $X$，同时也没有绕过 $g_mV_X$ 的电容前馈支路；受控源 $g_mV_X$ 单向驱动输出而不加载节点 $X$，各节点的 $RC$ 时间常数直接决定一个精确极点。反之，当 $C_{GD} \neq 0$ 时，跨接电容把两节点双向耦合起来，不仅在一次项中引入密勒倍增项 $R_S(1 + g_mR_D)C_{GD}$、在 $\xi$ 中引入交叉项 $C_{GD}(C_{GS} + C_{DB})$，还产生前馈零点 $+g_m/C_{GD}$，此时“一节点一极点”就只能作为近似估算。

### 结果

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s}.$$

**常见错误：** 将不同节点的电阻与电容交叉配对（如写成含 $R_SC_{DB}$ 或 $R_DC_{GS}$ 的因子），导致展开后一次项不等于 $R_SC_{GS} + R_DC_{DB}$。

**常见错误：** 在 $C_{GD} = 0$ 时仍保留有限零点；失去 $C_{GD}$ 前馈后分子退化为常数 $-g_mR_D$。

**常见错误：** 误以为二阶分母多项式不能因式分解为两个实一阶因子之积。
