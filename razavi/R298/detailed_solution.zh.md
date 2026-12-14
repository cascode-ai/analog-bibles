# 详细步骤 - R298

### 确定输入端口和晶体管接法

输入阻抗 $Z_{in}$ 从 $R_S$ 右侧的 X 节点看入，取流入该端口的电流 $I_x$ 为正。接入信号源时，$V_{in} = V_X + R_S I_x$。

两只晶体管均工作在饱和区。$M_1$ 是共源 NMOS，栅极接 X、漏极接输出 $V_{out}$、源极接地；$M_2$ 是 NMOS 源极跟随器，栅极接 $V_{out}$、源极接 X、漏极接电源 $V_{DD}$（交流地）。理想电流源 $I_1$、$I_2$ 在小信号下开路。图 6.60(a) 明确标注 $\lambda = \gamma = 0$，因此 $r_{O1}, r_{O2} \to \infty$ 且 $g_{mb2} = 0$。

<!-- diagram: diagram-01.cir -->

上述小信号图给出的是低频（无电容）核心电路；下文频域分析中再在对应节点并入器件电容 $C_X$、$C_Y$ 与 $C_F$。

### 低频节点电流

在 $s = 0$ 时，输出端对地电导为零且 $M_2$ 栅极不取电流，故输出 KCL 给出 $g_{m1}V_X = 0 \Rightarrow V_X = 0$。在 X 点，$M_2$ 向 X 注入电流 $g_{m2}(V_{out} - V_X)$，因此经 $M_2$ 流出 X 的电流与 $I_x$ 平衡：

$$
I_x = g_{m2}(V_X - V_{out}) = -g_{m2}V_{out}.
$$

将 $V_X = 0$ 代入 $V_{in} = V_X + R_S I_x$ 得 $I_x = V_{in}/R_S$，于是

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{1}{g_{m2}R_S}.
$$

作为有限输出电阻核对，临时保留 $r_{O1}$、$r_{O2}$（仍取 $\gamma = 0$）时，有 $V_{out} = -g_{m1}r_{O1}V_X$ 与 $Z_{in}^{-1}(0) = 1/r_{O2} + g_{m2}(1 + g_{m1}r_{O1})$。令 $r_{O1}, r_{O2} \to \infty$，即可还原 $Z_{in}(0) = 0$ 与 $H(0) = -1/(g_{m2}R_S)$。

### 计入晶体管电容

取衬底为交流地。图 6.60(a) 已限定 $\gamma = 0$，故体跨导 $g_{mb2} = 0$，而源-衬底 PN 结电容 $C_{SB2}$ 仍连接在 X 与交流地之间。饱和区忽略 $C_{GB}$ 时，器件电容可归并为两节点对地电容 $C_X$、$C_Y$ 以及跨接在 X 与 $V_{out}$ 之间的电容 $C_F$：

$$
C_X = C_{GS1} + C_{SB2}, \qquad C_F = C_{GD1} + C_{GS2}, \qquad C_Y = C_{DB1} + C_{GD2}.
$$

对地支路电流为 $sC_X V_X$ 与 $sC_Y V_{out}$，跨接支路从 X 吸取 $sC_F(V_X - V_{out})$、从输出端吸取反向电流。分别列两节点的 KCL：

- 输出节点（$V_{out}$）：$g_{m1}V_X + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0$，整理为 $B V_{out} = N V_X$。
- 输入节点（X）：$I_x = g_{m2}(V_X - V_{out}) + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$。

其中四个中间多项式为

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= s(C_Y + C_F),\\
P &= g_{m2} + s(C_X + C_F), & Q &= -(g_{m2} + sC_F).
\end{aligned}
$$

将 $V_{out} = (N/B)V_X$ 代入 $I_x = P V_X + Q V_{out}$，得 $B I_x = (PB + QN)V_X = D(s)V_X$，即 $Z_{in}(s) = B/D$。显式展开 $D(s) = PB + QN$：

$$
\begin{aligned}
PB &= \big[g_{m2} + s(C_X + C_F)\big]\,s(C_Y + C_F)\\
   &= s\,g_{m2}C_Y + s\,g_{m2}C_F + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= -(g_{m2} + sC_F)(sC_F - g_{m1})\\
   &= g_{m1}g_{m2} + s\,g_{m1}C_F - s\,g_{m2}C_F - s^2 C_F^2.
\end{aligned}
$$

两式相加时，$\pm s^2 C_F^2$ 与 $\pm s\,g_{m2}C_F$ 恰好全部消去。记 $\Xi = C_X C_Y + C_X C_F + C_Y C_F$，则

$$
D(s) = g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi.
$$

因此输入阻抗为

$$
Z_{in}(s) = \frac{B(s)}{D(s)} = \frac{s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi}.
$$

求传递函数时，将 $I_x = (D/B)V_X$ 与 $V_X = (B/N)V_{out}$ 代入 $V_{in} = V_X + R_S I_x$，得 $(B + R_S D)V_{out} = N V_{in}$。展开分母：

$$
\begin{aligned}
B(s) + R_S D(s) &= s(C_Y + C_F) + R_S\big[g_{m1}g_{m2} + s(g_{m2}C_Y + g_{m1}C_F) + s^2 \Xi\big]\\
                &= R_S g_{m1}g_{m2} + s\big[(1 + g_{m2}R_S)C_Y + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi.
\end{aligned}
$$

从而

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{R_S g_{m1}g_{m2} + s\big[(1 + g_{m2}R_S)C_Y + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

### 物理意义与极限核对

- 低频有源电感特性：当 $|s|$ 较小时，分母由常数项 $g_{m1}g_{m2}$ 主导，故 $Z_{in}(s) \approx s\,\dfrac{C_Y + C_F}{g_{m1}g_{m2}}$。反馈环路将输出端电容 $C_Y + C_F$ 变换为等效输入电感 $L_{eq} = (C_Y + C_F)/(g_{m1}g_{m2})$；在直流（$s = 0$）时退化为 $Z_{in}(0) = 0$、$H(0) = -1/(g_{m2}R_S)$。
- 高频极限（$s \to \infty$）：分母由 $s^2\Xi$ 主导，得 $Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$，恰好等于 $C_X$ 与 $C_F$、$C_Y$ 串联支路并联的纯电容阻抗。
