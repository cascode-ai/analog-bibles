# 详细步骤 - R015

思路： 栅极直接由 $V_X$ 驱动，源极接地，因此始终有 $V_{GS} = V_X$。漏极电压由漏极节点的基尔霍夫电流定律（KCL）决定，$I_1$、$R_1$ 中的电流和 $I_X$ 在该节点汇合。由 KCL 求出 $V_D$，据此判断 $M_1$ 何时离开饱和区，并描述各工作区中的 $I_X$ 和 $g_m$。

### 第 1 步 — 漏极节点的 KCL

源极和衬底都接地，因此没有体效应（body effect），$V_{TH} = 0.7$ V，并且

$$V_{GS} = V_X, \qquad V_{DS} = V_D .$$

在漏极节点，$I_1$ 和 $R_1$ 中的电流 $(V_X - V_D)/R_1$ 流入，$I_X$ 流出并进入 $M_1$：

$$I_X = I_1 + \frac{V_X - V_D}{R_1} \quad\Longleftrightarrow\quad V_D = V_X + R_1\,(I_1 - I_X).$$

所以 $I_X$ 可以超过 $I_1$：多出的电流由 $V_X$ 经 $R_1$ 提供（此时 $V_D < V_X$）。

### 2. 截止与导通模型

源体接地，$V_{GS}=V_X$、$V_{DS}=V_D$。漏极 KCL 为 $V_D=V_X+R_1(I_1-I_X)$。$V_X\le0.7\,\mathrm V$ 时 $I_X=g_m=0$、$V_D=V_X+I_1R_1$。导通时联立：

$$u=V_X-0.7\,\mathrm V,\quad d=V_D,\quad F=1+\lambda d,\quad \lambda=0.1\,\mathrm{V}^{-1},\quad\beta=\mu_nC_{ox}W/L,$$
$$I_X=I_1+\frac{V_X-d}{R_1}=\begin{cases}\beta u^2F/2,&d\ge u>0,\\
\beta(ud-d^2/2)F,&0<d<u,\end{cases}\quad
g_m=\begin{cases}\beta uF,&d\ge u>0,\\\beta dF,&0<d<u.\end{cases}$$

先假设饱和求解 KCL，再验证 $d\ge u$；否则解线性区并验证 $0<d<u$。$F$ 依赖漏压，所以饱和电流不再是输入的严格抛物线，跨导不再是直线，且两者一般依赖 $I_1,R_1$。

### 3. 转折与趋势

令 $d=u$，由 KCL 得到不变的边界电流与新的三次边界方程：

$$I_B=I_1+\frac{0.7\,\mathrm V}{R_1},\quad
\frac{\beta}{2}u_B^2(1+\lambda u_B)=I_B,\quad V_{X1}=0.7\,\mathrm V+u_B.$$

若 $V_{X1}>3\,\mathrm V$，扫描内不进入线性区。在线性区比较 $g_{m,B}=\beta u_B(1+\lambda u_B)$ 与 $G_1=1/R_1$：大于则随后下降，小于则上升，相等则恒定。

$g_m,g_{ds}$ 为固定其他端偏压的本征偏导。对 KCL 微分得到：

$$G_1=\frac1{R_1},\quad
\frac{dd}{dV_X}=\frac{G_1-g_m}{G_1+g_{ds}},\quad
\frac{dI_X}{dV_X}=\frac{g_m+g_{ds}}{1+R_1g_{ds}}>0.$$

电流持续上升，在 $d=u$ 处电流、跨导和电流斜率连续。线性区跨导随 $d$ 增大，故上述比较决定其趋向 $G_1$ 的方向。形式上延伸至大输入时，漏压由 $\beta d_\infty(1+\lambda d_\infty)=G_1$ 决定，跨导与电流斜率趋向 $G_1$；这不是到 3 V 必须达到的终值。

### 4. 示例与适用限制

统一示例取 $I_1=0.2\,\mathrm{mA}$、$R_1=1\,\mathrm{k\Omega}$、$\beta=2\,\mathrm{mA/V^2}$。$I_B=0.90000\,\mathrm{mA}$；三次方程正根 $u_B=0.90833\,\mathrm V$，故 $V_{X1}=1.60833\,\mathrm V$、$g_{m,B}=1.98167\,\mathrm{mS}$。最大漏压约 1.12472 V，3 V 电源留下约 1.87528 V；图假设此裕量足够。

| $V_X$ (V) | $V_D$ (V) | $I_X$ (mA) | $g_m$ (mS) |
|---:|---:|---:|---:|
| 1.50000 | 0.99624 | 0.70376 | 1.75940 |
| 1.60833 | 0.90833 | 0.90000 | 1.98167 |
| 3.00000 | 0.61158 | 2.58842 | 1.29797 |

在 1.5 V，$u=0.8\,\mathrm V$，$I_X=(2/2)(0.8)^2[1+0.1(0.99624)]=0.70376\,\mathrm{mA}$；KCL 给出 $d=1.5+1(0.2-0.70376)=0.99624\,\mathrm V>u$，验证饱和假设。

供流器要求 $V_{DD}-V_D\ge V_{\mathrm{head,min}}$，最低裕量由实现决定。检查扫尾、开启点和内部 $g_mR_1=1$ 的漏压极值；仅 $V_D<V_{DD}$ 不足以保证顺从。

**常见错误：** 把电流限制为 $I_1$。当 $V_D<V_X$，输入经 $R_1$ 提供额外电流。电阻影响漏压，栅源电压始终是 $V_X$。

![答案曲线](/q/R015/solution-r015.zh.svg)

![答案曲线](/q/R015/solution-r015-gm.zh.svg)
