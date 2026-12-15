# 详细步骤 - R303

### 确定输入端口与小信号模型

将 $R_S$ 右侧的输入节点记为 X，其小信号电压记为 $V_X$（在下方忽略器件电容的低频等效电路中标为 $v_X$）。定义经 $R_S$ 流入节点 X 的小信号端口电流为 $I_x$（图中标为 $i_{in}$），接入信号源时满足 $V_{in} = V_X + R_S I_x$。理想偏置电流源 $I_1$、$I_2$ 在小信号下开路，固定电位 $V_{DD}$ 与 $V_{b2}$ 为交流地。所有晶体管均工作在饱和区，且题图给定 $\lambda = \gamma = 0$。

- NMOS $M_1$（共栅级：源极接 X、栅极接交流地 $V_{b2}$、漏极接 $V_{out}$）：$v_{gs1} = 0 - V_X = -V_X$。其受控电流源由 $V_{out}$ 向下指向 X，大小为 $g_{m1}v_{gs1} = -g_{m1}V_X$。
- NMOS $M_2$（源极跟随器：漏极接交流地 $V_{DD}$、栅极接 $V_{out}$、源极接 X）：$v_{gs2} = V_{out} - V_X$。其受控电流源由交流地向上注入 X，大小为 $g_{m2}(V_{out} - V_X)$（下方忽略器件电容的低频小信号图中标为 $g_{m2}(v_{out} - v_X)$），等价于从 X 流出电流 $g_{m2}(V_X - V_{out})$。

<!-- diagram: diagram-01.cir -->

### 低频节点电流平衡

低频（忽略器件电容）时，输出节点除 $M_1$ 漏极外只连接开路的 $I_1$ 以及不取电流的 $M_2$ 栅极。输出端 KCL 给出

$$
g_{m1}v_{gs1} = -g_{m1}V_X = 0 \quad \Longrightarrow \quad V_X = 0.
$$

在节点 X 列写 KCL（由 $R_S$ 流入的电流加上经 $M_1$ 与 $M_2$ 流入的电流之和为零）：

$$
I_x + (-g_{m1}V_X) + g_{m2}(V_{out} - V_X) = 0 \quad \Longrightarrow \quad I_x = g_{m1}V_X + g_{m2}(V_X - V_{out}) = -g_{m2}V_{out}.
$$

由于对任意有限 $I_x$ 都有 $V_X = 0$，低频输入阻抗为零，且 $I_x = V_{in}/R_S$，由此得到形式上的负电压比：

$$
Z_{in}(0) = \frac{V_X}{I_x} = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = -\frac{1}{g_{m2}R_S}.
$$

### 计入器件电容

按第 6 章高频模型的常规约定，两只 NMOS 衬底均接交流地。按电容两端所接节点对各寄生电容归类：

- 节点 X 到交流地：$C_{GS1}$（栅极 $V_{b2}$ 至源极 X）、$C_{SB1}$（源极 X 至体端）与 $C_{SB2}$（源极 X 至体端）。
- 输出节点 $V_{out}$ 到交流地：$C_{GD1}$（栅极 $V_{b2}$ 至漏极 $V_{out}$）、$C_{DB1}$（漏极 $V_{out}$ 至体端）与 $C_{GD2}$（栅极 $V_{out}$ 至漏极 $V_{DD}$）；由于 $M_2$ 的漏极和体端均处于交流地，$C_{DB2}$ 被短路。
- 跨接在节点 X 与 $V_{out}$ 之间：$C_{GS2}$（栅极 $V_{out}$ 至源极 X）。

定义三个归并电容：

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{SB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GD2}, \\
C_F &= C_{GS2}.
\end{aligned}
$$

对地电容分别从 X 和 $V_{out}$ 抽取电流 $sC_X V_X$ 与 $sC_Y V_{out}$，跨接电容从 X 流向 $V_{out}$ 的电流为 $sC_F(V_X - V_{out})$（等价于流出 $V_{out}$ 的电流 $sC_F(V_{out} - V_X)$）。在输出端（流出电流之和为零）与节点 X（流入电流 $I_x$ 等于流出电流之和）分别列写原始 KCL 方程：

$$
-g_{m1}V_X + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0,
$$

$$
I_x = g_{m1}V_X + g_{m2}(V_X - V_{out}) + sC_X V_X + sC_F(V_X - V_{out}).
$$

将两式分别按 $V_{out}$ 和 $V_X$ 合并同类项：

$$
s(C_Y + C_F)V_{out} = (g_{m1} + sC_F)V_X \quad \Longrightarrow \quad V_{out} = \frac{g_{m1} + sC_F}{s(C_Y + C_F)}\,V_X,
$$

$$
I_x = \left[g_{m1} + g_{m2} + s(C_X + C_F)\right]V_X - (g_{m2} + sC_F)V_{out}.
$$

将 $V_{out}$ 代入 X 点方程并通分至公分母 $s(C_Y + C_F)$：

$$
I_x = \frac{\left[g_{m1} + g_{m2} + s(C_X + C_F)\right]s(C_Y + C_F) - (g_{m2} + sC_F)(g_{m1} + sC_F)}{s(C_Y + C_F)}\,V_X.
$$

展开分子可见三组交叉项（$\pm C_F^2 s^2$、$\pm g_{m1}C_F s$ 与 $\pm g_{m2}C_F s$）全部精确抵消：

$$
\begin{aligned}
&\left[g_{m1} + g_{m2} + s(C_X + C_F)\right]s(C_Y + C_F) - (g_{m2} + sC_F)(g_{m1} + sC_F) \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F + C_F^2\right]s^2 + (g_{m1} + g_{m2})(C_Y + C_F)s \\
&\qquad - \left[C_F^2 s^2 + (g_{m1} + g_{m2})C_F s + g_{m1}g_{m2}\right] \\
&\quad = \left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}.
\end{aligned}
$$

由此得到节点 X 处的输入阻抗：

$$
Z_{in}(s) = \frac{V_X}{I_x} = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}}.
$$

为求传递函数 $H(s) = V_{out}/V_{in}$，将 $I_x = V_X / Z_{in}(s)$ 与 $V_X = \dfrac{s(C_Y + C_F)}{g_{m1} + sC_F}V_{out}$ 代入 $V_{in} = V_X + R_S I_x$：

$$
\begin{aligned}
V_{in} &= V_X\left(1 + \frac{R_S}{Z_{in}(s)}\right) \\
&= \frac{s(C_Y + C_F)}{g_{m1} + sC_F}\left(1 + R_S\,\frac{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}}{s(C_Y + C_F)}\right)V_{out} \\
&= \frac{s(C_Y + C_F) + R_S\left\{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1} + g_{m2})C_Y s - g_{m1}g_{m2}\right\}}{g_{m1} + sC_F}\,V_{out}.
\end{aligned}
$$

将分母按 $s$ 的幂次合并同类项，得到传递函数：

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1} + g_{m2})C_Y\right]s - g_{m1}g_{m2}R_S}.
$$

令 $s = 0$ 得 $H(0) = g_{m1}/(-g_{m1}g_{m2}R_S) = -1/(g_{m2}R_S)$，与低频分析完全一致。

### 稳定性与有限 $r_O$ 校核

正反馈机制：$V_X$ 升高会经共栅管 $M_1$ 使 $V_{out}$ 升高，而源极跟随器 $M_2$ 又进一步把 $V_X$ 拉高。在正电容条件下，$H(s)$ 分母的二次项系数 $R_S\left[C_X C_Y + (C_X + C_Y)C_F\right] > 0$ 而常数项 $-g_{m1}g_{m2}R_S < 0$，因此必存在一个正实（右半平面）极点。可见该电路不稳定，低频电压比 $H(0) = -1/(g_{m2}R_S)$ 只是在假定工作点附近小信号模型的形式结果。

有限输出电阻校核：若在低频模型中计入有限的 $r_{O1}$、$r_{O2}$，输出端 KCL 给出 $V_{out} = (1 + g_{m1}r_{O1})V_X$，节点 X 的 KCL 给出 $I_x/V_X = 1/r_{O2} - g_{m1}g_{m2}r_{O1}$。只要 $g_{m1}g_{m2}r_{O1}r_{O2} > 1$，输入阻抗 $Z_{in}(0) = r_{O2}/(1 - g_{m1}g_{m2}r_{O1}r_{O2})$ 即为负值，且当两输出电阻共同趋于无穷大时从负侧趋于零（$0^-$）。
