# 详细步骤 - R323

**思路：** 对差分信号采用半边电路法：由对称性可知尾节点为交流虚地，栅极接固定直流偏置的 PMOS 电流源负载简化为其小信号输出电阻。因此每侧均为带信号源电阻 $R_S$、负载电阻 $R_L = r_{O1}\parallel r_{O3}$、输入管电容 $C_{GS1}$、$C_{GD1}$ 及集总输出电容 $C_L$ 的共源（CS）放大级。在栅极与漏极列写基尔霍夫电流定律（KCL）方程导出半边电路传递函数，即可得到差分传递函数。

### 第 1 步 — 简化为差分半边电路

<!-- diagram: diagram-01.cir -->

记尾节点为 P。对差分输入 $V_{in1} = +V_{in}/2$、$V_{in2} = -V_{in}/2$，电路左右两侧的所有小信号量大小相等、极性相反：

- 尾节点 P 接收两侧大小相等、方向相反的信号电流，而理想尾电流源无交流电流变化，故 P 为交流虚地（源-衬底结电容及尾节点寄生电容不流过差模电流）。
- PMOS 负载管 $M_3$、$M_4$ 的栅极接固定偏置、源极接 $V_{DD}$，故 $v_{gs3} = v_{gs4} = 0$，每只负载管仅表现为从输出端到交流地的输出电阻 $r_{O3}$（其漏端相关电容已按题意归并入 $C_L$）。

因此单侧半边电路中：$M_1$ 源极接交流地，栅极（节点 A）经 $R_S$ 由 $V_{in}/2$ 驱动，漏极接并联的 $C_L$ 与等效负载电阻

$$R_L = r_{O1}\parallel r_{O3} = \frac{r_{O1}r_{O3}}{r_{O1} + r_{O3}}.$$

### 第 2 步 — 半边电路的小信号模型

<!-- diagram: diagram-02.cir -->

节点 A 经 $R_S$ 接输入源 $v_i = V_{in}/2$，经 $C_{GS1}$ 接地，并经 $C_{GD1}$ 接输出端 $V_o = V_{out1}$；输出端有接地的受控电流源 $g_{m1}V_A$、电阻 $R_L$ 和电容 $C_L$，并经 $C_{GD1}$ 连回节点 A。

### 第 3 步 — 栅极与输出节点的 KCL 方程

在栅极节点 A（以流出电流之和为零），两边同乘以 $R_S$：

$$\frac{V_A - v_i}{R_S} + C_{GS1}s\,V_A + C_{GD1}s\,(V_A - V_o) = 0 ,$$

$$V_A\left[1 + R_S(C_{GS1} + C_{GD1})s\right] - R_SC_{GD1}s\,V_o = v_i . \qquad (1)$$

在漏极输出端 $V_o$（以流出电流之和为零）：

$$C_{GD1}s\,(V_o - V_A) + g_{m1}V_A + \frac{V_o}{R_L} + C_Ls\,V_o = 0 ,$$

$$V_A\,(g_{m1} - C_{GD1}s) = -V_o\left[\frac{1}{R_L} + (C_{GD1} + C_L)s\right]\quad\Longrightarrow\quad V_A = -V_o\,\frac{1 + R_L(C_{GD1} + C_L)s}{R_L(g_{m1} - C_{GD1}s)} . \qquad (2)$$

### 第 4 步 — 消去中间变量 $V_A$

将式 (2) 代入式 (1)，两边同乘以 $R_L(g_{m1} - C_{GD1}s)$：

$$-V_o\Big\{\left[1 + R_L(C_{GD1} + C_L)s\right]\left[1 + R_S(C_{GS1} + C_{GD1})s\right] + R_SR_LC_{GD1}s\,(g_{m1} - C_{GD1}s)\Big\} = v_i\,R_L(g_{m1} - C_{GD1}s).$$

展开花括号中的分母多项式：

$$
\begin{aligned}
D(s) &= 1 + \left[R_L(C_{GD1} + C_L) + R_S(C_{GS1} + C_{GD1}) + g_{m1}R_SR_LC_{GD1}\right]s\\
&\quad + R_SR_L\left[(C_{GD1} + C_L)(C_{GS1} + C_{GD1}) - C_{GD1}^2\right]s^2 ,
\end{aligned}
$$

其中 $s^2$ 项系数里的 $C_{GD1}^2$ 相互抵消：

$$(C_{GD1} + C_L)(C_{GS1} + C_{GD1}) - C_{GD1}^2 = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L \equiv \xi .$$

整理一次项系数后得半边电路传递函数：

$$\frac{V_o}{v_i} = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1}.$$

### 第 5 步 — 由半边电路得到差模传递函数

由于 $V_{out1} = (V_o/v_i)(V_{in}/2)$ 且 $V_{out2} = -V_{out1}$，差分输出为 $V_{out} = V_{out1} - V_{out2} = 2V_{out1} = (V_o/v_i)V_{in}$，故差模传递函数等于半边电路传递函数：

$$\frac{V_{out}}{V_{in}}(s) = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1},$$

$$R_L = r_{O1}\parallel r_{O3}, \qquad \xi = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L .$$

### 第 6 步 — 直流增益、零点与极点分析

- 直流增益（$s = 0$）：$-g_{m1}(r_{O1}\parallel r_{O3})$。
- 零点：$s_z = +g_{m1}/C_{GD1}$，位于右半平面，源于经 $C_{GD1}$ 的同相前馈电流 $C_{GD1}sV_A$ 与反相沟道电流 $g_{m1}V_A$ 在正实频率处抵消。
- 极点：记分母为 $1 + bs + as^2$（$a = R_SR_L\xi$），在主极点近似（两极点相距较远）下：

$$\omega_{p1} \approx \frac{1}{b} = \frac{1}{R_L(C_L + C_{GD1}) + R_S\left[(1 + g_{m1}R_L)C_{GD1} + C_{GS1}\right]},\qquad \omega_{p2} \approx \frac{b}{a} = \frac{R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)}{R_SR_L\,\xi}.$$

把一次项系数写成 $b=\tau_i+\tau_o$，其中输入项为 $\tau_i=R_S[C_{GS1}+(1+g_{m1}R_L)C_{GD1}]$，输出项为 $\tau_o=R_L(C_L+C_{GD1})$。两项都含 $R_L$，所以单凭 $R_L$ 大小无法判断哪一项主导。当 $\tau_o\gg\tau_i$ 时，输出端主导。若还满足 $C_L\gg C_{GD1}$，则 $\omega_{p1}\approx 1/(R_LC_L)$。

由式 (2) 得 $V_o/V_A=R_L(sC_{GD1}-g_{m1})/(1+s\tau_o)$。栅漏电容电流为 $sC_{GD1}V_A(1-V_o/V_A)$，故低频倍增因子为 $1+g_{m1}R_L$。若输出先滚降，栅漏增益的幅值在高频已减小，沿用直流密勒因子会高估输入电容，因而可能低估高频输入极点的频率。

### 结果

$$\frac{V_{out}}{V_{in}}(s) = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1}$$

其中 $R_L = r_{O1}\parallel r_{O3}$，$\xi = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L$。

**常见错误：** 将负载电阻误取为 $1/g_{m3}$（当成二极管连接负载）或仅取 $r_{O3}$ 而漏并 $r_{O1}$。

**常见错误：** 在差分激励下把尾节点当成有信号摆幅的源极负反馈节点，而非交流虚地。

**常见错误：** 将零点符号写反成左半平面零点（$C_{GD1}s + g_{m1}$），或漏掉耦合写成一阶传递函数。
