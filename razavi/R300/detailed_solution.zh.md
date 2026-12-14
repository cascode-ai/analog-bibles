# 详细步骤 - R300

### 确定输入端口和晶体管接法

输入阻抗 $Z_{in}$ 从 $R_S$ 右侧的 X 节点看入，取流入该端口的电流 $I_x$ 为正。接入信号源时，$V_{in} = V_X + R_S I_x$。

两只晶体管均工作在饱和区。$M_1$ 是共源 NMOS，栅极接 X、漏极接输出（$V_{out}$）、源极接地；$M_2$ 是共栅 PMOS，源极接 $V_{out}$、漏极接 X、栅极接固定偏置 $V_b$（交流地）。理想电流源 $I_1$、$I_2$ 在小信号下开路。图 6.60(c) 明确标注 $\lambda = \gamma = 0$，因此 $r_{O1}, r_{O2} \to \infty$ 且 $g_{mb2} = 0$。由于 $v_{sg2} = V_{out} - 0 = V_{out}$，$M_2$ 从源极（$V_{out}$）流向漏极（X）的增量电流为 $g_{m2}V_{out}$。

<!-- diagram: diagram-01.cir -->

上述小信号图给出的是低频（无电容）核心电路；下文频域分析中再在对应节点并入器件电容 $C_X$、$C_Y$ 与 $C_F$。

### 低频节点电流

在 $s = 0$ 时，输出节点的 KCL 给出

$$
g_{m1}V_X + g_{m2}V_{out} = 0 \quad\Longrightarrow\quad V_{out} = -\frac{g_{m1}}{g_{m2}}\,V_X.
$$

在节点 X，由 $M_2$ 流入的电流 $g_{m2}V_{out}$ 与端口电流 $I_x$ 平衡：

$$
I_x + g_{m2}V_{out} = 0 \quad\Longrightarrow\quad I_x = -g_{m2}V_{out} = g_{m1}V_X.
$$

因此 $V_{in} = V_X + R_S I_x = (1 + g_{m1}R_S)V_X$，从而

$$
Z_{in}(0) = \frac{1}{g_{m1}}, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = -\frac{g_{m1}}{g_{m2}(1 + g_{m1}R_S)}.
$$

### 计入晶体管电容

取衬底为交流地（NMOS 衬底接地，PMOS 衬底接 $V_{DD}$）。图 6.60(c) 已限定 $\gamma = 0$，故体跨导 $g_{mb2} = 0$，但 $V_{out}$ 与交流地 $V_{DD}$ 之间的源-衬底 PN 结电容 $C_{SB2}$ 仍保留。此外，$M_2$ 栅极处于交流地（$V_b$），因此 $C_{GD2}$ 从 X 接地、$C_{GS2}$ 从 $V_{out}$ 接地，两者都不跨接 X 与 $V_{out}$。饱和区忽略 $C_{GB}$ 时：

$$
C_X = C_{GS1} + C_{DB2} + C_{GD2}, \qquad C_F = C_{GD1}, \qquad C_Y = C_{DB1} + C_{SB2} + C_{GS2}.
$$

对地支路电流为 $sC_X V_X$ 与 $sC_Y V_{out}$，跨接支路从 X 吸取 $sC_F(V_X - V_{out})$、从输出端吸取反向电流。分别列两节点的 KCL：

- 输出节点（$V_{out}$）：$g_{m1}V_X + g_{m2}V_{out} + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0 \Rightarrow B V_{out} = N V_X$。
- 输入节点（X）：$I_x = -g_{m2}V_{out} + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$。

其中

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= g_{m2} + s(C_Y + C_F),\\
P &= s(C_X + C_F), & Q &= -(g_{m2} + sC_F).
\end{aligned}
$$

消去 $V_{out} = (N/B)V_X$ 得 $B I_x = (PB + QN)V_X = D(s)V_X$，即 $Z_{in}(s) = B/D$。显式展开 $D(s) = PB + QN$：

$$
\begin{aligned}
PB &= s(C_X + C_F)\big[g_{m2} + s(C_Y + C_F)\big]\\
   &= s\,g_{m2}C_X + s\,g_{m2}C_F + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= -(g_{m2} + sC_F)(sC_F - g_{m1})\\
   &= g_{m1}g_{m2} + s\,g_{m1}C_F - s\,g_{m2}C_F - s^2 C_F^2.
\end{aligned}
$$

两式相加时，$\pm s^2 C_F^2$ 与 $\pm s\,g_{m2}C_F$ 恰好全部消去。记 $\Xi = C_X C_Y + C_X C_F + C_Y C_F$，则

$$
D(s) = g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi.
$$

从而输入阻抗为

$$
Z_{in}(s) = \frac{B(s)}{D(s)} = \frac{g_{m2} + s(C_Y + C_F)}{g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi}.
$$

求传递函数时，将 $I_x = (D/B)V_X$ 与 $V_X = (B/N)V_{out}$ 代入 $V_{in} = V_X + R_S I_x$，得 $(B + R_S D)V_{out} = N V_{in}$。展开分母：

$$
\begin{aligned}
B(s) + R_S D(s) &= g_{m2} + s(C_Y + C_F) + R_S\big[g_{m1}g_{m2} + s(g_{m2}C_X + g_{m1}C_F) + s^2 \Xi\big]\\
                &= g_{m2}(1 + g_{m1}R_S) + s\big[C_Y + g_{m2}R_S C_X + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi.
\end{aligned}
$$

于是

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{g_{m2}(1 + g_{m1}R_S) + s\big[C_Y + g_{m2}R_S C_X + (1 + g_{m1}R_S)C_F\big] + s^2 R_S \Xi}.
$$

### 极限核对

- 直流极限（$s = 0$）：直接令 $s = 0$ 即还原 $Z_{in}(0) = 1/g_{m1}$ 与 $H(0) = -g_{m1}/[g_{m2}(1 + g_{m1}R_S)]$。
- 高频极限（$s \to \infty$）：$Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$，与从 X 看入的纯电容网络一致。
