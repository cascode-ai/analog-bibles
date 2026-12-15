# 详细步骤 - R302

### 确定输入端口与小信号模型

将 $R_S$ 右侧的输入节点记为 X，其小信号电压记为 $V_X$。定义经 $R_S$ 流入节点 X 的小信号端口电流为 $I_x$（在下方低频小信号图中标为 $i_{in}$），接入信号源时满足 $V_{in} = V_X + R_S I_x$。理想偏置电流源 $I_1$、$I_2$ 在小信号下开路，固定电位 $V_{DD}$、$V_{b1}$、$V_{b2}$ 为交流地。所有晶体管均工作在饱和区，且题图给定 $\lambda = \gamma = 0$。

两只晶体管的栅极在小信号下均接地，且都仅连接在节点 X 与 $V_{out}$ 之间：

- NMOS $M_1$（源极接 X、漏极接 $V_{out}$、栅极接交流地）：$v_{gs1} = 0 - V_X = -V_X$。其受控电流源由漏极（$V_{out}$）指向源极（X），大小为 $g_{m1}v_{gs1} = -g_{m1}V_X$。
- PMOS $M_2$（源极接 $V_{out}$、漏极接 X、栅极接交流地）：$v_{gs2} = 0 - V_{out} = -V_{out}$。在小信号图中，其受控电流源由漏极（X）指向源极（$V_{out}$），大小为 $g_{m2}v_{gs2} = -g_{m2}V_{out}$，等价于从 $V_{out}$ 向下流向 X 的电流 $+g_{m2}V_{out}$。

<!-- diagram: diagram-01.cir -->

### 低频节点电流平衡

低频（忽略器件电容）时，两支受控电流源只在 X 与 $V_{out}$ 组成的两节点孤岛内部流动。

在输出节点列写 KCL（流出 $V_{out}$ 的电流代数和为零）：

$$
g_{m1}v_{gs1} - g_{m2}v_{gs2} = -g_{m1}V_X + g_{m2}V_{out} = 0 \quad \Longrightarrow \quad V_{out} = +\frac{g_{m1}}{g_{m2}}V_X.
$$

在节点 X 列写 KCL（由 $R_S$ 流入的电流加上从 $V_{out}$ 流来的两支路电流之和为零）：

$$
I_x + \left(-g_{m1}V_X + g_{m2}V_{out}\right) = 0.
$$

由输出节点 KCL 可知括号内恒为零，因此对任意非零 $V_X$ 都有 $I_x = 0$。由此 $R_S$ 中无信号电流流过，故 $V_X = V_{in}$，且

$$
Z_{in}(0) = \frac{V_X}{I_x} = \infty, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{g_{m1}}{g_{m2}}.
$$

### 计入器件电容

在标准高频 MOSFET 模型中，NMOS（$M_1$）体端（$p$ 型衬底）接地，PMOS（$M_2$）体端（$n$ 阱）接 $V_{DD}$，两只晶体管的体端均为交流地。由于题图给定 $\gamma = 0$，两管均不引入体效应跨导（$g_{mb1} = g_{mb2} = 0$），但源/漏扩散区与交流地体端之间的结电容依然存在。按电容两端所接节点对各寄生电容归类：

- 节点 X 到交流地：$C_{GS1}$（栅极 $V_{b2}$ 至源极 X）、$C_{SB1}$（源极 X 至接地体端）、$C_{GD2}$（栅极 $V_{b1}$ 至漏极 X）与 $C_{DB2}$（漏极 X 至接 $V_{DD}$ 的体端）。
- 输出节点 $V_{out}$ 到交流地：$C_{GD1}$（栅极 $V_{b2}$ 至漏极 $V_{out}$）、$C_{DB1}$（漏极 $V_{out}$ 至接地体端）、$C_{GS2}$（栅极 $V_{b1}$ 至源极 $V_{out}$）与 $C_{SB2}$（源极 $V_{out}$ 至接 $V_{DD}$ 的体端）。
- 节点 X 与 $V_{out}$ 之间：各交叠电容与结电容均不直接跨接在这两个节点之间（且 $C_{GB1}$、$C_{GB2}$ 两端均接交流地，不影响小信号响应）。

定义两个对地节点总电容：

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{GD2} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2} + C_{SB2}.
\end{aligned}
$$

两个对地电容分别从 X 和 $V_{out}$ 抽取电流 $sC_X V_X$ 与 $sC_Y V_{out}$。在输出端（流出电流之和为零）与 X 点（经 $R_S$ 流入的电流等于流出 X 的电流）分别列写原始 KCL 方程：

$$
-g_{m1}V_X + g_{m2}V_{out} + sC_Y V_{out} = 0,
$$

$$
I_x = g_{m1}V_X - g_{m2}V_{out} + sC_X V_X = (g_{m1} + sC_X)V_X - g_{m2}V_{out}.
$$

由输出端 KCL 解出 $V_{out}$：

$$
(g_{m2} + sC_Y)V_{out} = g_{m1}V_X \quad \Longrightarrow \quad V_{out} = \frac{g_{m1}}{g_{m2} + sC_Y}V_X.
$$

将 $V_{out}$ 代入 X 点 KCL 并通分：

$$
\begin{aligned}
I_x &= \left[(g_{m1} + sC_X) - \frac{g_{m1}g_{m2}}{g_{m2} + sC_Y}\right]V_X \\
&= \frac{(g_{m1} + sC_X)(g_{m2} + sC_Y) - g_{m1}g_{m2}}{g_{m2} + sC_Y}\,V_X.
\end{aligned}
$$

展开分子可见常数项 $g_{m1}g_{m2}$ 精确相消，并提取公因子 $s$：

$$
\begin{aligned}
(g_{m1} + sC_X)(g_{m2} + sC_Y) - g_{m1}g_{m2}
&= g_{m1}g_{m2} + s(g_{m1}C_Y + g_{m2}C_X) + s^2 C_X C_Y - g_{m1}g_{m2} \\
&= s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right].
\end{aligned}
$$

因此节点 X 处的输入阻抗为

$$
Z_{in}(s) = \frac{V_X}{I_x} = \frac{g_{m2} + sC_Y}{s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}.
$$

当 $s \to 0$ 时，$Z_{in}(s) \approx \dfrac{1}{s\left(C_X + \dfrac{g_{m1}}{g_{m2}}C_Y\right)} \to \infty$，自然退化回低频无穷大输入阻抗。

为求传递函数 $H(s) = V_{out}/V_{in}$，将 $I_x = V_X / Z_{in}(s)$ 与 $V_X = \dfrac{g_{m2} + sC_Y}{g_{m1}}V_{out}$ 代入 $V_{in} = V_X + R_S I_x$：

$$
\begin{aligned}
V_{in} &= V_X\left(1 + \frac{R_S}{Z_{in}(s)}\right) \\
&= \frac{g_{m2} + sC_Y}{g_{m1}}\left(1 + \frac{R_S s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}{g_{m2} + sC_Y}\right)V_{out} \\
&= \frac{g_{m2} + sC_Y + R_S s\left[C_X C_Y s + g_{m1}C_Y + g_{m2}C_X\right]}{g_{m1}}\,V_{out}.
\end{aligned}
$$

取倒数并将分母按 $s$ 的幂次合并整理，得到传递函数：

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1}}{R_S C_X C_Y s^2 + \left[C_Y + R_S(g_{m1}C_Y + g_{m2}C_X)\right]s + g_{m2}}.
$$

令 $s = 0$ 得 $H(0) = +g_{m1}/g_{m2}$，与低频结果完全一致。
