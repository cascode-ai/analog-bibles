# 详细步骤 - R299

### 确定输入端口和晶体管接法

输入阻抗 $Z_{in}$ 从 $R_S$ 右侧的 X 节点看入，取流入该端口的电流 $I_x$ 为正。接入信号源时，$V_{in} = V_X + R_S I_x$。

两只晶体管均工作在饱和区。$M_1$ 是由 X 驱动输出（$V_{out}$）的 NMOS 共源级，源极接地；$M_2$ 是 PMOS 共源级，源极接电源 $V_{DD}$（交流地）、栅极接 $V_{out}$、漏极接 X。两管源极均处于交流地，因此不存在体效应（$g_{mb1} = g_{mb2} = 0$）。理想电流源 $I_1$、$I_2$ 在小信号下开路。图 6.60(b) 明确标注 $\lambda \ne 0$，故保留有限输出电阻 $r_{O1}$（$V_{out}$ 到地）与 $r_{O2}$（X 到交流地）。$V_{out}$ 升高会减小 PMOS 注入 X 的电流，等效为从 X 流出的增量电流 $g_{m2}V_{out}$。

<!-- diagram: diagram-01.cir -->

上述小信号图给出的是低频（无电容）核心电路；下文频域分析中再在对应节点并入器件电容 $C_X$、$C_Y$ 与 $C_F$。

### 低频节点电流

在 $s = 0$ 时，输出节点的 KCL 给出

$$
g_{m1}V_X + \frac{V_{out}}{r_{O1}} = 0 \quad\Longrightarrow\quad V_{out} = -g_{m1}r_{O1}V_X.
$$

节点 X 的 KCL 给出

$$
I_x = \frac{V_X}{r_{O2}} + g_{m2}V_{out} = \left(\frac{1}{r_{O2}} - g_{m1}g_{m2}r_{O1}\right)V_X = \frac{1 - g_{m1}r_{O1}g_{m2}r_{O2}}{r_{O2}}\,V_X.
$$

因此

$$
Z_{in}(0) = \frac{V_X}{I_x} = \frac{r_{O2}}{1 - g_{m1}r_{O1}g_{m2}r_{O2}}.
$$

将 $I_x$ 代入 $V_{in} = V_X + R_S I_x$ 得

$$
V_{in} = V_X\left[1 + \frac{R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}{r_{O2}}\right] = \frac{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}{r_{O2}}\,V_X,
$$

结合 $V_{out} = -g_{m1}r_{O1}V_X$ 即得

$$
H(0) = \frac{V_{out}}{V_{in}}(0) = \frac{-g_{m1}r_{O1}r_{O2}}{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}.
$$

关于正负阻与稳定性区间，记 $L = g_{m1}r_{O1}g_{m2}r_{O2}$。当 $L > 1$ 时低频输入电阻 $Z_{in}(0)$ 为负，$L = 1$ 时为无穷大，$L < 1$ 时为正。环路增益很大（$L \gg 1$）时，$Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$；若同时满足 $R_S g_{m1}g_{m2}r_{O1} \gg 1$，形式上的直流电压比趋于 $+1/(g_{m2}R_S)$。若 $r_{O2} + R_S(1 - L) = 0$，直流方程奇异；若 $r_{O2} + R_S(1 - L) < 0$，下文传递函数分母的常数项为负而 $s^2$ 项系数为正，存在右半平面正实极点。

### 计入晶体管电容

取衬底为交流地。饱和区忽略 $C_{GB}$ 时，器件电容归并为两节点对地电容 $C_X$、$C_Y$ 以及跨接在 X 与 $V_{out}$ 之间的电容 $C_F$：

$$
C_X = C_{GS1} + C_{DB2}, \qquad C_F = C_{GD1} + C_{GD2}, \qquad C_Y = C_{DB1} + C_{GS2}.
$$

对地支路电流为 $sC_X V_X$ 与 $sC_Y V_{out}$，跨接支路从 X 吸取 $sC_F(V_X - V_{out})$、从输出端吸取反向电流。分别列两节点的 KCL：

- 输出节点（$V_{out}$）：$g_{m1}V_X + V_{out}/r_{O1} + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0 \Rightarrow B V_{out} = N V_X$。
- 输入节点（X）：$I_x = V_X/r_{O2} + g_{m2}V_{out} + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$。

其中

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= \frac{1}{r_{O1}} + s(C_Y + C_F),\\
P &= \frac{1}{r_{O2}} + s(C_X + C_F), & Q &= g_{m2} - sC_F.
\end{aligned}
$$

消去 $V_{out} = (N/B)V_X$ 得 $B I_x = (PB + QN)V_X = D(s)V_X$，即 $Z_{in}(s) = B/D$。显式展开 $D(s) = PB + QN$：

$$
\begin{aligned}
PB &= \left[\frac{1}{r_{O2}} + s(C_X + C_F)\right]\left[\frac{1}{r_{O1}} + s(C_Y + C_F)\right]\\
   &= \frac{1}{r_{O1}r_{O2}} + s\left(\frac{C_X + C_F}{r_{O1}} + \frac{C_Y + C_F}{r_{O2}}\right) + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= (g_{m2} - sC_F)(sC_F - g_{m1})\\
   &= -g_{m1}g_{m2} + s(g_{m1} + g_{m2})C_F - s^2 C_F^2.
\end{aligned}
$$

两式相加时，$\pm s^2 C_F^2$ 恰好消去。记 $\Xi = C_X C_Y + C_X C_F + C_Y C_F$，则

$$
D(s) = \left(\frac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\frac{C_X + C_F}{r_{O1}} + \frac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi.
$$

从而输入阻抗为

$$
Z_{in}(s) = \frac{\dfrac{1}{r_{O1}} + s(C_Y + C_F)}{\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\dfrac{C_X + C_F}{r_{O1}} + \dfrac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi}.
$$

将 $I_x = (D/B)V_X$ 与 $V_X = (B/N)V_{out}$ 代入 $V_{in} = V_X + R_S I_x$，得 $(B + R_S D)V_{out} = N V_{in}$。展开分母：

$$
B(s) + R_S D(s) = \left[\frac{1}{r_{O1}} + R_S\!\left(\frac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \frac{R_S}{r_{O2}}\right) + R_S\!\left(\frac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi.
$$

于是

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{\left[\dfrac{1}{r_{O1}} + R_S\!\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \dfrac{R_S}{r_{O2}}\right) + R_S\!\left(\dfrac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi}.
$$

### 极限核对

- 直流极限（$s = 0$）：直接令 $s = 0$ 即还原 $Z_{in}(0) = r_{O2}/(1 - g_{m1}r_{O1}g_{m2}r_{O2})$ 与 $H(0) = -g_{m1}r_{O1}r_{O2}/[r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})]$。
- 高频极限（$s \to \infty$）：$Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$，与从 X 看入的纯电容网络一致。
