# 详细步骤 - R313

### 偏置及电容假设

固定偏置 $V_b$ 的栅极和体端均为交流地。采用题给有效尺寸 $W = 50\ \mu\mathrm{m}$、$L = 0.5\ \mu\mathrm{m}$ 及长沟道饱和平方律。取 $\epsilon_{ox} \simeq 3.9\epsilon_0$，由表 2.1 中 $t_{ox} = 9\ \mathrm{nm}$ 得

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} \simeq 3.84\ \mathrm{fF/\mu m^2},
\qquad
g_m = \sqrt{2\mu_n C_{ox}(W/L)_1 I_D} \simeq 5.18\ \mathrm{mS}.
$$

由题给 $I_D = 1\ \mathrm{mA}$、$R_D = 2\ \mathrm{k\Omega}$ 得漏极静态电压 $V_{D,Q} = V_{DD} - I_D R_D = 1\ \mathrm{V}$。题面未给源极直流电压；衬底接地时，饱和条件要求 $1\ \mathrm{V} - V_{S,Q} \ge V_{ov} = 2I_D/g_m \simeq 0.386\ \mathrm{V}$。下文以满足该条件的 $V_{S,Q} = 0$ 为示例。体跨导为

$$
g_{mb} = \frac{\gamma g_m}{2\sqrt{\Phi + V_{SB}}}, \qquad \Phi = 2\Phi_F.
$$

示例取 $V_{SB} = 0$，得 $g_{mb} \simeq 1.23\ \mathrm{mS}$、$g_m + g_{mb} \simeq 6.41\ \mathrm{mS}$。题设 $\lambda = 0$ 使沟道输出电导为零。

由 $C_{GD} = W C_{GDO}$ 得 $20\ \mathrm{fF}$；源侧交叠电容未单独列出，按对称近似 $C_{GSO} \simeq C_{GDO}$ 得 $C_{GS} = \tfrac{2}{3}W L C_{ox} + W C_{GSO} \simeq 84.0\ \mathrm{fF}$。反偏电压为 $V_R$、面积为 $A$、周长为 $P$ 的源体或漏体结电容为

$$
C_j(V_R) = \frac{A C_J}{(1 + V_R/P_B)^{M_J}} + \frac{P C_{JSW}}{(1 + V_R/P_B)^{M_{JSW}}}.
$$

题面未指定源/漏扩散区长度。取常见示例的矩形扩散长度 $E = 1.5\ \mu\mathrm{m}$、宽度 $W = 50\ \mu\mathrm{m}$，得 $A = 75\ \mu\mathrm{m}^2$、$P = 103\ \mu\mathrm{m}$。代入表 2.1 参数得 $C_{SB}(0) \simeq 42.4\ \mathrm{fF}$、$C_{DB}(1\ \mathrm{V}) \simeq 30.3\ \mathrm{fF}$，于是 $C_S = C_{GS} + C_{SB} \simeq 126.3\ \mathrm{fF}$、$C_D = C_{GD} + C_{DB} \simeq 50.3\ \mathrm{fF}$。

### 求共栅级的传递函数

由漏极流向源极的增量电流为 $-(g_m + g_{mb})V_S$。按图 6.31 定义两个对交流地的节点电容 $C_S = C_{GS} + C_{SB}$ 与 $C_D = C_{GD} + C_{DB}$，在源、漏节点分别列写 KCL：

$$
\frac{V_{in} - V_S}{R_S} = (g_m + g_{mb} + sC_S)V_S, \qquad
\left(\frac{1}{R_D} + sC_D\right)V_{out} = (g_m + g_{mb})V_S.
$$

由于 $\lambda = 0$ 且 $C_{GD}$ 接交流地栅极，漏极电压不反馈至源节点方程，传递函数直接分解为两个独立实极点：

$$
\frac{V_{out}}{V_{in}}(s) = \frac{(g_m + g_{mb})R_D}{\left[1 + (g_m + g_{mb})R_S + sR_S C_S\right](1 + sR_D C_D)}.
$$

由此读出低频增益及两个极点位置：

$$
A_0 = \frac{(g_m + g_{mb})R_D}{1 + (g_m + g_{mb})R_S}, \qquad
s_S = -\frac{g_m + g_{mb} + 1/R_S}{C_S}, \qquad
s_D = -\frac{1}{R_D C_D}.
$$

在计入体效应与漏体结反偏的示例中，代入 $g_m + g_{mb} = 6.41\ \mathrm{mS}$、$C_S = 126.3\ \mathrm{fF}$、$C_D = 50.3\ \mathrm{fF}$，得增益 $+1.73$，两极点为 $s_S = -5.87\times 10^{10}\ \mathrm{rad/s}$ 与 $s_D = -9.94\times 10^9\ \mathrm{rad/s}$，按 $f = |s|/(2\pi)$ 折合频率 $9.34\ \mathrm{GHz}$ 和 $1.58\ \mathrm{GHz}$。若两结电容均取零偏值且忽略 $g_{mb}$（$g_m = 5.18\ \mathrm{mS}$、$C_S = 126.3\ \mathrm{fF}$、$C_D = 62.4\ \mathrm{fF}$），同式给出 $A_0 = +1.68$、$f_S = 7.79\ \mathrm{GHz}$ 和 $f_D = 1.28\ \mathrm{GHz}$。

### 与同器件共源级比较

对照对象为习题 6.3（教材第 1 版题号 6.9；第 2 版教材将习题 6.9 改排为其他电路，但此处原文误沿用了“习题 6.9”的交叉引用）中采用相同器件尺寸与电阻参数的共源级（$(W/L)_1 = 50/0.5$、$I_{D1} = 1\ \mathrm{mA}$、$R_D = 2\ \mathrm{k\Omega}$、$R_S = 1\ \mathrm{k\Omega}$），此处同样取 $\lambda = 0$ 作同口径对照。该共源级源极接地，$R_S$ 改接栅极，$C_{GD}$ 跨接栅极和漏极输出：

<!-- diagram: diagram-01.cir -->

直流时栅极不取电流，故低频增益为 $A_0 = -g_m R_D \simeq -10.4$。求极点时，分别对栅、漏节点列 KCL：

$$
\begin{aligned}
\frac{V_{in} - V_G}{R_S} &= sC_{GS}V_G + sC_{GD}(V_G - V_{out}), \\
0 &= g_m V_G + \left(\frac{1}{R_D} + sC_{DB}\right)V_{out} + sC_{GD}(V_{out} - V_G).
\end{aligned}
$$

消去 $V_G$ 可得归一化分母 $1 + bs + as^2$，其中

$$
\begin{aligned}
a &= R_S R_D\left[C_{GS}C_{GD} + (C_{GS} + C_{GD})C_{DB}\right], \\
b &= R_S C_{GS} + R_S(1 + g_m R_D)C_{GD} + R_D(C_{GD} + C_{DB}), \\
s_{1,2} &= \frac{-b \pm \sqrt{b^2 - 4a}}{2a}.
\end{aligned}
$$

代入反偏漏结参数（$R_S = 1\ \mathrm{k\Omega}$、$R_D = 2\ \mathrm{k\Omega}$、$g_m R_D = 10.37$、$C_{GS} \simeq 84.0\ \mathrm{fF}$、$C_{GD} = 20\ \mathrm{fF}$、$C_{DB} \simeq 30.3\ \mathrm{fF}$），逐项计算一次项系数 $b$：

$$
\begin{aligned}
b &\simeq (1\ \mathrm{k\Omega})(84.0\ \mathrm{fF}) + (1\ \mathrm{k\Omega})(1 + 10.37)(20\ \mathrm{fF}) + (2\ \mathrm{k\Omega})(50.3\ \mathrm{fF}) \\
&\simeq 84.0\ \mathrm{ps} + 227.3\ \mathrm{ps} + 100.6\ \mathrm{ps} \simeq 412\ \mathrm{ps} = 4.12\times 10^{-10}\ \mathrm{s},
\end{aligned}
$$

且 $a \simeq 9.66\times 10^{-21}\ \mathrm{s^2}$，两极点频率分别为 $0.41\ \mathrm{GHz}$ 和 $6.37\ \mathrm{GHz}$。若改取零偏结电容 $C_{DB} \simeq 42.4\ \mathrm{fF}$，则 $R_D(C_{GD} + C_{DB})$ 增至 $124.8\ \mathrm{ps}$（$b \simeq 436\ \mathrm{ps}$、$a \simeq 1.22\times 10^{-20}\ \mathrm{s^2}$），两极点频率变为 $0.39\ \mathrm{GHz}$ 和 $5.31\ \mathrm{GHz}$。

可见仅密勒项 $R_S(1 + g_m R_D)C_{GD} \simeq 227\ \mathrm{ps}$ 一项即占 $b$ 的一半以上，将共源级主极点拉低至约 $0.4\ \mathrm{GHz}$。而在共栅级中，$C_{GD}$ 接在交流地栅极上，直接并入 $C_D$ 而不发生密勒倍增，从而将主极点频率提高至 $1.58\ \mathrm{GHz}$（或 $1.28\ \mathrm{GHz}$），代价是源端 $R_S$ 分压使低频增益幅值降低约 6 倍。
