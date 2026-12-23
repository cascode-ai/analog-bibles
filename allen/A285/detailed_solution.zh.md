# 详细步骤 - A285

两个电源和偏置电池都叠加在 $v_{ground}$ 上，因此整个运放随之浮动。把每个节点电压平移 $-v_{ground}$，电源和偏置重新回到交流地；在这一参考系中，地噪声改为以 $-v_{ground}$ 的信号出现在接地输入端和 $C_L$ 的下端。在平移参考系中求解双节点模型，再加回 $v_{ground}$。

### 第 1 步 — 平移参考系与反馈极性

在 [图 1] 中，M4 为二极管连接，第一级输出取自 M1/M3 的公共漏极（跨过 M2/M4 漏极连线接到 M6 栅极和 $C_c$）。当 M1 栅极电位正向升高时，M1/M3 漏极电位下降，从而使 PMOS 管 M6 导通增强、$v_{out}$ 升高；可见 M1 是同相输入端（$+$），M2 是反相输入端（$-$），$v_{out}$ 接回 M2 栅极构成负反馈单位增益跟随器。由匹配管对的对称性，M1/M3 漏极处的第一级输出电导等于题给的 $G_I = g_{ds1}+g_{ds3} = g_{ds2}+g_{ds4}$。

对每个节点定义 $v'=v-v_{ground}$。由于 $V_{DD}$、$V_{SS}$ 和 $V_{BIAS}$ 均为挂在浮动电源轨上的直流电池（小信号下 $v_{dd}=v_{ss}=v_{bias}=v_{ground}$），在平移参考系中 $v'_{dd}=v'_{ss}=v'_{bias}=0$（因此 M5、M7 的栅源小信号电压 $v'_{gs}=0$），并且

- M1 栅极（同相输入端，接信号地）位于 $v'_{g1}=-v_{ground}$；
- M2 栅极（反相输入端，接输出）位于 $v'_{g2}=v'_{out}=v_{out}-v_{ground}$；
- $C_L$ 下端位于 $-v_{ground}$，因此经 $C_L$ 流出输出节点的电流为 $sC_L\left(v'_{out}-(-v_{ground})\right)=sC_L(v'_{out}+v_{ground})=sC_Lv_{out}$。

因此运放的差模输入为

$$
v_{id}=v'_{g1}-v'_{g2}=-v_{ground}-v'_{out}=-v_{out}.
$$

### 第 2 步 — 节点方程

记平移参考系中的第一级输出电压为 $V_1$。在双节点小信号模型（$v'_{dd}=v'_{ss}=0$）中，第一级从节点 $V_1$ 抽走电流 $g_{mI}v_{id}$，第二级 PMOS 管 M6 从输出节点抽走电流 $g_{mII}V_1$（对应正的开环直流增益 $A_v(0)=g_{mI}g_{mII}/(G_IG_{II})$）。对第一级输出节点和输出节点列 KCL：

$$
\begin{aligned}
(G_I+sC_c)V_1-sC_cv'_{out}+g_{mI}v_{id}&=0,\\
G_{II}v'_{out}+sC_L(v'_{out}+v_{ground})+sC_c(v'_{out}-V_1)+g_{mII}V_1&=0 .
\end{aligned}
$$

### 第 3 步 — 传递函数

将 $v_{id}=-v_{ground}-v'_{out}$ 代入第一级方程并解出 $V_1$：

$$
V_1=\frac{(g_{mI}+sC_c)v'_{out}+g_{mI}v_{ground}}{G_I+sC_c}.
$$

将其代入输出节点方程 $(g_{mII}-sC_c)V_1+(G_{II}+sC_c+sC_L)v'_{out}+sC_Lv_{ground}=0$，两边同乘 $(G_I+sC_c)$，其中的 $\pm s^2C_c^2$ 项相互抵消，得到

$$
\frac{v'_{out}}{v_{ground}}=-\frac{g_{mI}g_{mII}+s(C_LG_I-C_cg_{mI})+s^2C_cC_L}{D(s)},
$$

其中分母正是单位增益跟随器的精确闭环特征多项式：

$$
D(s)=g_{mI}g_{mII}+G_IG_{II}+s\left[C_c(g_{mII}-g_{mI}+G_I+G_{II})+C_LG_I\right]+s^2C_cC_L.
$$

由 $v_{out}/v_{ground}=1+v'_{out}/v_{ground}$ 加回 $v_{ground}$ 后，分子中的 $g_{mI}g_{mII}$、$sC_LG_I$、$-sC_cg_{mI}$ 与 $s^2C_cC_L$ 项全部抵消，即得

$$
\frac{v_{out}}{v_{ground}}=\frac{G_IG_{II}+sC_c(g_{mII}+G_I+G_{II})}{g_{mI}g_{mII}+G_IG_{II}+s\left[C_c(g_{mII}-g_{mI}+G_I+G_{II})+C_LG_I\right]+s^2C_cC_L}.
$$

### 第 4 步 — 低频增益与零极点

直流时（$s=0$）：

$$
\frac{v_{out}}{v_{ground}}(0)=\frac{G_IG_{II}}{g_{mI}g_{mII}+G_IG_{II}}\approx\frac{G_IG_{II}}{g_{mI}g_{mII}}=\frac1{A_v(0)},
$$

与 $v_{ground}$ 同相。令分子为零即得精确的左半平面零点，在 $g_{mII}\gg G_I,G_{II}$ 时化简为

$$
z=-\frac{G_IG_{II}}{C_c(g_{mII}+G_I+G_{II})}\approx-\frac{G_IG_{II}}{g_{mII}C_c}=-|p_1|=-\frac{GB}{A_v(0)},
$$

即运放的开环主极点。

在 $g_{mI},g_{mII}\gg G_I,G_{II}$（且 $C_cg_{mII}\gg C_LG_I$）时，分母简化为

$$
D(s)\approx s^2C_cC_L+sC_c(g_{mII}-g_{mI})+g_{mI}g_{mII},
$$

它与单位增益跟随器的闭环分母完全相同（因此其根也与单位增益跟随器测得的 $\mathrm{PSRR}^+=(1+A_v)/A_{dd}$ 的零点相同）。记 $GB=g_{mI}/C_c$、$|p_2|=g_{mII}/C_L$，该二次式具有两个实根的充要条件为 $|p_2|/GB\ge 4/(1-g_{mI}/g_{mII})^2$。当 $g_{mII}\gg g_{mI}$ 且两极点相距较远（$|p_2|\gg GB$）时，$D(s)$ 近似分解为 $g_{mI}g_{mII}(1+sC_c/g_{mI})(1+sC_L/g_{mII})$，得到极点

$$
p_A\approx-\frac{g_{mI}}{C_c}=-GB,\qquad p_B\approx-\frac{g_{mII}}{C_L}=-|p_2| .
$$

（在中等相位裕度的典型设计中，$|p_2|/GB<4/(1-g_{mI}/g_{mII})^2$，此时二次式给出一对共轭复数极点，满足自然频率 $\omega_n=\sqrt{GB\cdot|p_2|}$ 与 $2\zeta\omega_n\approx(g_{mII}-g_{mI})/C_L$。）在两极点相距较远的近似下，

$$
\frac{v_{out}}{v_{ground}}\approx\frac1{A_v(0)}\cdot\frac{1+s/|p_1|}{(1+s/GB)(1+s/|p_2|)} .
$$

### 第 5 步 — 频响形状与晶体管级补充

幅频响应整体呈带通形状：

- **$\omega \ll |p_1|$**：保持在 $1/A_v(0)$ ——高环路增益迫使 $v_{out}$ 紧跟 M1 端的安静信号地，从而抑制地噪声。
- **$|p_1| \ll \omega \ll GB$**：随开环增益滚降，响应以 $+20$ dB/十倍频程上升（约等于 $s/GB$）。
- **$GB \ll \omega \ll |p_2|$**：平坦在 $\approx g_{mII}/(g_{mII}-g_{mI})\approx 1$（$0$ dB）——反馈环路已经打开，同时 $C_c$ 将 M6 栅漏短接，输出几乎无衰减地跟随浮动电源轨。
- **$\omega \gg |p_2|$**：$C_L$ 相对 M6 的等效电导 $g_{mII}$ 将输出节点旁路至信号地，响应以 $-20$ dB/十倍频程下降（约等于 $|p_2|/s$）。

**晶体管级模型补充。** 双节点模型忽略了尾电流源管 M5 的有限输出电导 $g_{ds5}$。在完整晶体管级小信号模型中，$g_{ds5}$ 产生第一级共模增益 $A_{cm1}\approx -g_{ds5}/(2g_{m3})$，经第二级放大后得到整级开环共模增益 $A_{cm}=A_{cm1}A_2\approx +g_{ds5}g_{m6}/[2g_{m3}(g_{ds6}+g_{ds7})]$。由于平移参考系中的输入包含共模分量 $v'_{icm}=(v'_{g1}+v'_{g2})/2=v_{out}/2-v_{ground}$，联立 $v_{out}-v_{ground}=A_v(0)(-v_{out})+A_{cm}(v_{out}/2-v_{ground})$ 可得低频增益变为 $(1-A_{cm})/(1+A_v(0)-A_{cm}/2)\approx(1-A_{cm})/A_v(0)$（典型参数下约为双节点模型值的 $0.5\text{--}0.6$ 倍）。由于分子的 $sC_cg_{mII}$ 项基本不受影响，零点同样按该因子移动至 $z\approx -(1-A_{cm})|p_1|$（若 $A_{cm}>1$ 则进入右半平面），而闭环极点几乎不变。
