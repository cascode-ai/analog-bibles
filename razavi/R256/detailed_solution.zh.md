# 详细步骤 - R256

**思路：** 用平方律电流写出节点 X 和 Y 的基尔霍夫电流定律（KCL）方程，然后随着 $I_{REF}$ 增大，依次分析电路经历的各个区域：(i) 自偏置（self-biased）区域，此时源极跟随器（source follower）$M_3$ 提供一部分电流；(ii) $M_3$ 截止，电路成为带电阻负载的普通电流镜（current mirror）；(iii) $M_1$ 进入线性区。用一个数值例子（$\beta = 2.68\ \mathrm{mA/V^2}$，$R_1 = 10\ \mathrm{k}\Omega$）确定曲线的形状。

### 第 1 步 — 器件方程与 KCL

假设三只 NMOS 相同（$M_1=M_2=M_3$），跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，三管衬底均接地，采用教材默认 $V_{DD}=3\ \mathrm{V}$、$I_{REF}\ge0$，并先忽略表 2.1 中的沟道长度调制（取 $\lambda=0$ 而非 $\lambda=0.1\ \mathrm{V}^{-1}$）作一阶草图。$M_3$（漏极接 $V_{DD}$，栅极接 Y，源极接 X）是一个从 Y 到 X 的源极跟随器，可以向 X 额外注入电流。它的衬底接地，因此 $V_{SB3} = V_X$，存在体效应。取 $\lambda = 0$：

$$
\begin{aligned}
I_{D2} &= \frac{\beta}{2}(V_X - V_{TH0})^2 \quad (M_2 \text{ 二极管连接，导通时饱和}),\\
I_{D1} &= \frac{\beta}{2}(V_X - V_{TH0})^2 \quad \text{当 } M_1 \text{ 饱和，即 } V_Y \ge V_X - V_{TH0},\\
I_{D3} &= \frac{\beta}{2}\left(V_Y - V_X - V_{TH3}\right)^2 \quad \text{当 } V_Y - V_X > V_{TH3}, \text{否则电流为 } 0,
\end{aligned}
$$

其中

$$
\begin{aligned}
V_{TH3}(x)&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+x}-\sqrt{2|\phi_F|}\right)\\
&=0.70\ \mathrm V+(0.45\ \mathrm V^{1/2})
   \left(\sqrt{0.90\ \mathrm V+x}-\sqrt{0.90\ \mathrm V}\right).
\end{aligned}
$$

器件电流式中 $V_{TH3}$ 表示 $V_{TH3}(V_X)$。用 $V_{GS}(I)=V_{TH0}+\sqrt{2I/\beta}$ 表示饱和管承载电流 $I$ 所需的栅源电压。

$M_3$ 导通时必定处于饱和区（saturation region）：由于 $V_Y \le V_{DD}$，有 $V_{DS3} = V_{DD} - V_X \ge V_Y - V_X - V_{TH3}$。

$M_3$ 导通还要求 $V_Y>V_X+V_{TH3}(V_X)>V_X-V_{TH0}$。由于 $M_1$ 的源极接地，这保证 $V_{DS1}>V_{OV1}$。因此在 $M_3$ 导通的整个区间，$M_1$ 始终饱和。

节点 X 和节点 Y 的 KCL 方程（栅极不取电流）：

$$I_{D2} = I_{REF} + I_{D3}, \tag{1}$$

$$\frac{V_{DD} - V_Y}{R_1} = I_{D1}. \tag{2}$$

当 $M_1$ 饱和时，$I_{D1} = I_{D2}$，把这一公共电流记为 $I_1$。于是 $V_Y = V_{DD} - R_1I_1$，$V_X = V_{TH0} + \sqrt{2I_1/\beta}$。

### 第 2 步 — $I_{REF} = 0$：环路自行导通

即使 $I_{REF} = 0$，电路也会导通：假如没有电流，则 $V_Y = V_{DD} = 3$ V，而 $V_X \le 0.7$ V，于是 $V_{GS3} \ge 2.3$ V，远高于 $V_{TH3}$，$M_3$ 必然导通。

当 $I_{REF} = 0$ 时，由 (1) 得 $I_{D3} = I_{D2} = I_1 \equiv I_0$：$M_3$ 为二极管连接（diode-connected）的 $M_2$ 提供电流，$M_1$ 复制该电流，并使其流过 $R_1$。沿着从 $V_{DD}$ 到地的环路，有 $V_Y = V_{GS2} + V_{GS3}$ 和 $V_Y = V_{DD} - R_1I_0$，因此 $I_0$ 满足

$$V_{DD} - R_1I_0 = \underbrace{V_{TH0} + \sqrt{\frac{2I_0}{\beta}}}_{V_{GS2} = V_X} + \underbrace{V_{TH3}(V_X) + \sqrt{\frac{2I_0}{\beta}}}_{V_{GS3}} .$$

这是一个负反馈环路：$I_0$ 增大会使 $V_Y = V_{DD} - R_1I_0$ 降低，从而使 $V_{GS3}$ 以及 $M_3$ 注入 X 的电流减小，于是 $I_{D2}$ 和 $I_{D1}$ 又回落。因此工作点是唯一且确定的。

数值（示意参数：取 $W/L = 10/0.5$ 与精简表 2.1 未列出的典型示意值 $\mu_n C_{ox} = 134\ \mu\mathrm{A/V^2}$，故 $\beta = 134\ \mu\mathrm{A/V^2}\times(10/0.5) = 2.68\ \mathrm{mA/V^2}$，并取 $R_1 = 10\ \mathrm{k}\Omega$）。数值求解得 $I_0 = 89.6\ \mu\mathrm{A}$。验算：

$$
\begin{aligned}
V_{ov} &= \sqrt{2I_0/\beta} = \sqrt{2(89.6\ \mu\mathrm{A})/(2.68\ \mathrm{mA/V^2})} = \sqrt{0.0669}\ \mathrm{V} = 0.259\ \mathrm{V},\\
V_X &= 0.7 + 0.259 = 0.959\ \mathrm{V},\\
V_{TH3}(V_X)&\simeq0.887\ \mathrm V,\qquad
V_{GS3}=V_{TH3}(V_X)+V_{ov}\simeq1.145\ \mathrm V,\\
V_Y &= V_X + V_{GS3} = 0.959 + 1.145 = 2.104\ \mathrm{V},\\
V_{DD} - R_1I_0 &= 3 - (10\ \mathrm{k}\Omega)(89.6\ \mu\mathrm{A}) = 2.104\ \mathrm{V}.
\end{aligned}
$$

$M_1$ 处于饱和区（$V_Y = 2.10$ V $> V_X - 0.7 = 0.26$ V）。体效应使 $V_{TH3}$ 升高了 0.19 V，从而使环路电流略有减小。

### 第 3 步 — $I_{REF}$ 较小：$M_3$ 让出电流

当 $I_{REF}$ 从零开始增大时，环路使 $I_1$（从而 $V_X$ 和 $V_Y$）几乎保持不变，因此新增的 $I_{REF}$ 大部分取代了原先由 $M_3$ 提供的电流。对于小的变化量，令

$$g_m = \beta(V_X - V_{TH0}) \ (M_1, M_2), \qquad g_{m3} = \beta(V_Y - V_X - V_{TH3}), \qquad g_{mb3} = g_{m3}\,\frac{\gamma}{2\sqrt{2|\phi_F| + V_X}},$$

由 $V_X = V_{TH0} + \sqrt{2I_1/\beta}$ 和 $V_Y = V_{DD} - R_1I_1$ 得

$$dV_X = \frac{dI_1}{g_m}, \qquad dV_Y = -R_1\,dI_1 .$$

$M_3$ 电流的变化量为：

$$
\begin{aligned}
dI_{D3} &= g_{m3}(dV_Y - dV_X) - g_{mb3}\,dV_X\\
&= g_{m3}\left(-R_1\,dI_1 - \frac{dI_1}{g_m}\right) - g_{mb3}\frac{dI_1}{g_m}\\
&= -\,dI_1\left[g_{m3}R_1 + \frac{g_{m3} + g_{mb3}}{g_m}\right].
\end{aligned}
$$

代入 (1)，即 $dI_1 = dI_{REF} + dI_{D3}$，并合并 $dI_1$ 项：

$$
\begin{aligned}
dI_1\left[1 + g_{m3}R_1 + \frac{g_{m3} + g_{mb3}}{g_m}\right] &= dI_{REF},\\
\frac{dV_Y}{dI_{REF}} = \frac{-R_1}{1 + g_{m3}R_1 + (g_{m3} + g_{mb3})/g_m}, &\qquad \frac{dV_X}{dI_{REF}} = \frac{1/g_m}{1 + g_{m3}R_1 + (g_{m3} + g_{mb3})/g_m}.
\end{aligned}
$$

$I_{REF} = 0$ 处的数值（三个器件都流过 89.6 μA）：

$$
\begin{aligned}
g_m = g_{m3} &= \beta V_{ov} = (2.68\ \mathrm{mA/V^2})(0.259\ \mathrm{V}) = 0.693\ \mathrm{mS},\\
g_{mb3} &= 0.693\ \mathrm{mS}\times\frac{0.45}{2(1.363)} = 0.114\ \mathrm{mS},\\
\text{分母} &= 1 + (0.693\ \mathrm{mS})(10\ \mathrm{k}\Omega) + \frac{0.693 + 0.114}{0.693} = 1 + 6.93 + 1.17 = 9.10,\\
\frac{dV_Y}{dI_{REF}} &= -\frac{10\ \mathrm{k}\Omega}{9.10} = -1.10\ \mathrm{k}\Omega, \qquad \frac{dV_X}{dI_{REF}} = \frac{1.44\ \mathrm{k}\Omega}{9.10} = 0.16\ \mathrm{k}\Omega .
\end{aligned}
$$

因此 $V_X$ 仅略微上升，而 $V_Y$ 缓慢下降。随着 $I_{D3}$ 减小，$g_{m3}$ 和 $g_{mb3}$ 趋于零，$V_Y$ 的斜率平滑地变陡并趋向 $-R_1$：在这一区域，$V_Y$ 曲线向下弯曲。

### 第 4 步 — 转折点：$M_3$ 截止

在截止边界，$V_Y=V_X+V_{TH3}(V_X)$，且 $I_1=I_{REF}^*$。代入两节点关系，得到
$$
V_{DD}-R_1I_{REF}^*=V_{GS}(I_{REF}^*)+V_{TH3}\big(V_{GS}(I_{REF}^*)\big).
$$
左端随 $I_{REF}^*$ 增大而下降，右端则上升，故边界唯一。代入算例参数求得 $I_{REF}^*\simeq111.939\ \mu\mathrm A$、$V_X\simeq0.98903\ \mathrm V$。此时 $V_{TH3}(V_X)\simeq0.89158\ \mathrm V$，两边均约为 $V_Y\simeq1.88061\ \mathrm V$。

### 第 5 步 — $M_3$ 截止：带电阻负载的普通电流镜

当 $I_{REF} > I_{REF}^*$ 时，$I_{D3} = 0$，$I_{D2} = I_{REF}$，只要 $M_1$ 饱和，就会复制这一电流：

$$V_X = 0.7\ \mathrm{V} + \sqrt{\frac{2I_{REF}}{\beta}} \ \ \text{（按平方根上升）}, \qquad V_Y = V_{DD} - R_1I_{REF} \ \ \text{（直线，斜率为 } -R_1\text{）}.$$

$M_3$ 不会重新导通：$V_Y$ 下降而 $V_X$ 上升，因此 $V_Y - V_X$ 只会越来越低于 $V_{TH3}$。在此饱和镜像区内，$V_Y$ 在 $V_{DD}-R_1I_{REF}=V_{GS}(I_{REF})$ 处与 $V_X$ 相交。若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），仅带来轻微定量偏移（例如 $I_{REF}=0$ 时 $V_X\approx0.942\ \mathrm{V}$、$V_Y\approx2.056\ \mathrm{V}$，相对 $\lambda=0$ 的 $0.959\ \mathrm{V}$ 与 $2.104\ \mathrm{V}$），并因 $I_{D1}=I_{REF}(1+\lambda V_Y)/(1+\lambda V_X)$ 使 $M_3$ 截止后的 $V_Y$ 略微弯曲而非严格斜率 $-R_1$，三区间定性形态保持不变。

### 第 6 步 — $M_1$ 进入线性区，$V_Y$ 趋于零

$M_3$ 截止后，令 $u=V_X-V_{TH0}=\sqrt{2I_{REF}/\beta}$。在饱和边界 $V_Y=u_B$，把 $I_{REF,B}=\beta u_B^2/2$ 代入 $V_Y=V_{DD}-R_1I_{REF,B}$，得到二次方程及其正根
$$
\frac{\beta R_1}{2}u_B^2+u_B-V_{DD}=0,\qquad
u_B=\frac{2V_{DD}}{1+\sqrt{1+2\beta R_1V_{DD}}},\qquad
I_{REF,B}=\frac{\beta}{2}u_B^2 .
$$
算例中 $\beta R_1=26.8\ \mathrm V^{-1}$，$u_B=6.00\ \mathrm V/(1+\sqrt{161.8})\simeq0.43732\ \mathrm V$，故 $I_{REF,B}\simeq256.268\ \mu\mathrm A$、$V_X\simeq1.13732\ \mathrm V$。

当 $I_{REF}>I_{REF,B}$ 时，$M_3$ 保持截止，X 仍由 $M_2$ 的二极管关系确定。Y 点的线性区负载线为
$$
\frac{V_{DD}-V_Y}{R_1}=\beta\left(uV_Y-\frac{V_Y^2}{2}\right),\qquad
u=V_X-V_{TH0}=\sqrt{\frac{2I_{REF}}{\beta}},\qquad 0\le V_Y<u .
$$
乘以 $R_1$ 并整理，对较小根作有理化，得到
$$
\frac{\beta R_1}{2}V_Y^2-(1+\beta R_1u)V_Y+V_{DD}=0,
\qquad
V_Y=\frac{2V_{DD}}{1+\beta R_1u+\sqrt{(1+\beta R_1u)^2-2\beta R_1V_{DD}}}.
$$
在 $0\le V_Y\le u$ 内，电阻电流严格递减，器件电流递增。$V_Y=0$ 时电阻电流较大，而 $V_Y=u$ 时器件电流较大，故较小根是区间内的唯一物理解。对负载线求导，利用 $du/dI_{REF}=1/(\beta u)$，得到
$$
\frac{dV_Y}{dI_{REF}}
=-\frac{\beta R_1 V_Y}{1+\beta R_1(u-V_Y)}\frac{du}{dI_{REF}}
=-\frac{R_1 V_Y}{u[1+\beta R_1(u-V_Y)]}.
$$
在边界 $V_Y=u_B$ 时，线性区斜率等于饱和段斜率 $-R_1$，两段也都给出 $V_Y=u_B$。理想模型中，随 $I_{REF}$ 继续增加，较小根趋于零，$I_{D1}$ 趋于 $V_{DD}/R_1$。若外推到 $V_X>V_{DD}$，$M_3$ 较低的沟道端变为 $V_{DD}$，由于 $V_Y\le V_{DD}$，该管仍截止。实际参考源的顺从电压未给定。

### 第 7 步 — 用于画草图的数值表

取 $I_{REF}=1.00\ \mathrm{mA}$，第 6 步的小根使用 $1+\beta R_1u\simeq24.15167$、$2\beta R_1V_{DD}=160.8$。代入得
$$
u=\sqrt{\frac{2(1.00\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}\simeq0.86387\ \mathrm V,\qquad
V_Y\simeq\frac{6.00\ \mathrm V}{24.15167+\sqrt{24.15167^2-160.8}}\simeq0.13421\ \mathrm V .
$$
因此 $V_X=V_{TH0}+u\simeq1.56387\ \mathrm V$，且 $V_Y<u$，满足线性区条件。把该电压代入电阻与线性区电流式，验证两支路电流均约为 $0.28658\ \mathrm{mA}$。

计入体效应、按平方律模型对 (1)–(2) 完整求解的结果（$\beta = 2.68\ \mathrm{mA/V^2}$，$R_1 = 10\ \mathrm{k}\Omega$）：

| $I_{REF}$ (μA) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.959 | 2.104 |
| 50.000 | 0.968 | 2.041 |
| 100.000 | 0.981 | 1.939 |
| 111.939 | 0.989 | 1.881 |
| 256.268 | 1.137 | 0.437 |
| 1000.000 | 1.564 | 0.134 |
| 2000.000 | 1.922 | 0.092 |

![节点电压 V_X、V_Y 的分段曲线](/q/R256/solution-node-voltages.zh.svg)
