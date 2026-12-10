# 详细步骤 - R255

**思路：** 利用平方律的晶体管电流，对节点 X 和 Y 列 KCL 方程。先在 $I_{REF} = 0$ 时求解，再求微分，得出 $V_X$ 和 $V_Y$ 随 $I_{REF}$ 增大如何变化，找出两条曲线的交点，并跟踪 $M_1$ 在 $I_{REF}$ 较大时进入线性区的过程。用一个数值示例使草图具体化。

### 第 1 步 — KCL 方程

采用教材默认条件 $V_{DD} = 3$ V 及表 2.1 中的 $V_{TH} = 0.7$ V。作一阶草图时补充以下常规建模假设：两只 NMOS 相同（$M_1 = M_2$），跨导系数均为 $\beta = \mu_nC_{ox}(W/L)$，衬底接地（无体效应），$I_{REF} \ge 0$，且忽略表 2.1 的 $\lambda = 0.1\ \mathrm{V}^{-1}$（取 $\lambda = 0$）。$M_2$ 为二极管连接（diode-connected），因此始终饱和，且两个晶体管的 $V_{GS} = V_X$。所以，当 $M_1$ 也饱和时，

$$I_{D1} = I_{D2} = \frac{\beta}{2}(V_X - V_{TH})^2 .$$

对 X 和 Y 列 KCL：

$$I_{REF} + \frac{V_Y - V_X}{R_2} = I_{D2}, \tag{1}$$

$$\frac{V_{DD} - V_Y}{R_1} = I_{D1} + \frac{V_Y - V_X}{R_2}. \tag{2}$$

由于 $I_{D1} = I_{D2}$，用 (1) 的左边替换 (2) 中的 $I_{D1}$，得

$$\frac{V_{DD} - V_Y}{R_1} = I_{REF} + \frac{2(V_Y - V_X)}{R_2}. \tag{3}$$

若计入表 2.1 的沟道长度调制（$\lambda = 0.1\ \mathrm{V}^{-1}$）或尺寸不等（$\beta_1 = k\beta_2$），仅带来轻微定量偏移（例如下文算例在 $I_{REF}=0$ 时 $V_X,V_Y$ 由 $0.927/1.618\ \mathrm{V}$ 微移至 $0.916/1.596\ \mathrm{V}$，尺寸不等则将交点移至 $V_{DD}-kR_1I_{REF}=V_X$、线性区渐近值移至 $1/(\beta_1 R_2)$），自偏置、相交及线性区趋平的定性形态不变。

### 第 2 步 — $I_{REF} = 0$ 时的工作点

即使 $I_{REF} = 0$，电路也会导通：如果没有电流，$R_1$ 和 $R_2$ 会把 X 拉到 $V_{DD} = 3$ V，从而使 $M_2$ 导通。因此电流从 $V_{DD}$ 经 $R_1$ 和 $R_2$ 流入二极管 $M_2$，$M_1$ 复制该电流。记该电流为 $I_0 = I_{D2}$。在 $I_{REF} = 0$ 时，由 (1) 得 $V_Y - V_X = R_2I_0$，由 (3) 得 $V_{DD} - V_Y = 2R_1I_0$（$R_1$ 同时承载 $M_1$ 和 $R_2$ 的电流）。因此

$$V_Y = V_{DD} - 2R_1I_0, \qquad V_X = V_{DD} - (2R_1 + R_2)I_0 .$$

结合二极管关系 $V_X = V_{TH} + \sqrt{2I_0/\beta}$，得到关于 $I_0$ 的一个方程，相当于一个经等效电阻 $2R_1 + R_2$ 由 $V_{DD}$ 偏置的二极管：

$$V_{DD} - (2R_1 + R_2)I_0 = V_{TH} + \sqrt{\frac{2I_0}{\beta}} .$$

因此在 $I_{REF} = 0$ 时，$V_{TH} < V_X < V_Y < V_{DD}$：$V_X$ 略高于 0.7 V，$V_Y$ 比它高 $R_2I_0$。由于 $V_Y > V_X > V_X - V_{TH}$，$M_1$ 处于饱和。

数值示例（贯穿全文使用）。取示意参数 $W/L = 10/0.5$ 及典型示意值 $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$（精简表 2.1 未列出），故 $\beta = 134\ \mu\mathrm{A/V^2}\times20 = 2.68\ \mathrm{mA/V^2}$，并取 $R_1 = R_2 = 10\ \mathrm{k}\Omega$：

$$3\ \mathrm{V} - (30\ \mathrm{k}\Omega)\,I_0 = 0.7\ \mathrm{V} + \sqrt{\frac{2I_0}{2.68\ \mathrm{mA/V^2}}}.$$

令 $u_0=V_X-V_{TH}=\sqrt{2I_0/\beta}$，则 $I_0=\beta u_0^2/2$。代入前式得
$$
a_0u_0^2+u_0-(V_{DD}-V_{TH})=0,\qquad a_0=(2R_1+R_2)\frac{\beta}{2}.
$$
示例中 $a_0=(30\ \mathrm{k}\Omega)(2.68\ \mathrm{mA/V^2})/2=40.2\ \mathrm{V}^{-1}$，所以 $(40.2\ \mathrm{V}^{-1})u_0^2+u_0-2.30\ \mathrm{V}=0$。导通分支取正根
$$
u_0=\frac{-1+\sqrt{1+4(40.2\ \mathrm{V}^{-1})(2.30\ \mathrm{V})}}
{2(40.2\ \mathrm{V}^{-1})}\approx0.22708\ \mathrm{V}.
$$
于是 $I_0=(\beta/2)u_0^2\approx69.1\ \mu\mathrm{A}$，$V_X=V_{TH}+u_0\approx0.92708\ \mathrm{V}$，$V_Y=V_{DD}-2R_1I_0\approx1.61805\ \mathrm{V}$。由于 $V_Y>u_0$，$M_1$ 的饱和假设成立。

### 第 3 步 — $M_1$ 饱和时 $V_X$ 和 $V_Y$ 的斜率

使 $I_{REF}$ 增加 $dI$。则 $I_{D2}$ 变化 $g_m\,dV_X$，其中 $g_m = \beta(V_X - V_{TH})$。对 (1) 求微分：

$$dI + \frac{dV_Y - dV_X}{R_2} = g_m\,dV_X \quad\Longrightarrow\quad dV_Y - dV_X = R_2\,(g_m\,dV_X - dI). \tag{4}$$

对 (3) 求微分，再代入 (4)：

$$
\begin{aligned}
-\frac{dV_Y}{R_1} &= dI + \frac{2(dV_Y - dV_X)}{R_2}\\
-\frac{dV_Y}{R_1} &= dI + 2(g_m\,dV_X - dI) = 2g_m\,dV_X - dI\\
dV_Y &= R_1\,(dI - 2g_m\,dV_X). \tag{5}
\end{aligned}
$$

式 (4) 也可以写成 $dV_Y = (1 + g_mR_2)\,dV_X - R_2\,dI$。令其等于 (5)：

$$
\begin{aligned}
(1 + g_mR_2)\,dV_X - R_2\,dI &= R_1\,dI - 2g_mR_1\,dV_X\\
\left[1 + g_m(2R_1 + R_2)\right]dV_X &= (R_1 + R_2)\,dI\\
\frac{dV_X}{dI_{REF}} &= \frac{R_1 + R_2}{1 + g_m(2R_1 + R_2)} .
\end{aligned}
$$

把它代回 (5)：

$$
\begin{aligned}
\frac{dV_Y}{dI_{REF}} &= R_1\left[1 - \frac{2g_m(R_1 + R_2)}{1 + g_m(2R_1 + R_2)}\right]
= R_1\,\frac{1 + 2g_mR_1 + g_mR_2 - 2g_mR_1 - 2g_mR_2}{1 + g_m(2R_1 + R_2)}\\
&= -\,\frac{R_1\,(g_mR_2 - 1)}{1 + g_m(2R_1 + R_2)} = -\,\frac{R_1\,(R_2 - 1/g_m)}{2R_1 + R_2 + 1/g_m}.
\end{aligned}
$$

含义：

- $dV_X/dI_{REF}$ 为正且很小：当 $g_mR_1$ 和 $g_mR_2$ 较大时，它约为 $(R_1 + R_2)/[g_m(2R_1 + R_2)]$，小于 $1/g_m$，因此 $V_X$ 缓慢上升，比二极管电压上升得稍慢。
- 在通常的情况下，即 $g_mR_2 > 1$ 时，$dV_Y/dI_{REF}$ 为负，因为 $M_1$ 经 $R_1$ 吸取不断增大的镜像电流。当 $g_mR_2 \gg 1$ 时，斜率趋于 $-R_1R_2/(2R_1 + R_2)$，因此 $V_Y$ 几乎线性地下降。
- 若 $g_mR_2 < 1$（$R_2$ 很小或器件很弱），$V_Y$ 与上升的 $V_X$ 耦合得非常紧，以致它起初会上升；由于 $g_m$ 随 $I_{REF}$ 增大，它在 $g_mR_2 = \beta R_2(V_X - V_{TH}) = 1$ 处达到峰值，或者一直上升到 $M_1$ 退出饱和。例如：$\beta = 1\ \mathrm{mA/V^2}$，$R_1 = 2\ \mathrm{k}\Omega$，$R_2 = 0.5\ \mathrm{k}\Omega$ 时，$I_{REF} = 0$ 处 $V_Y = 1.68$ V，3 mA 处为 1.96 V。

示例在 $I_{REF} = 0$ 时的数值：

$$
\begin{aligned}
g_m &= (2.68\ \mathrm{mA/V^2})(0.22708\ \mathrm{V}) = 0.609\ \mathrm{mS}, \qquad \frac{1}{g_m} = 1.64\ \mathrm{k}\Omega, \qquad g_mR_2 = 6.1 > 1,\\
\frac{dV_X}{dI_{REF}} &= \frac{20\ \mathrm{k}\Omega}{1 + (0.609\ \mathrm{mS})(30\ \mathrm{k}\Omega)} = \frac{20\ \mathrm{k}\Omega}{19.3} = 1.04\ \mathrm{k}\Omega \ \ (1.04\ \mathrm{mV}/\mu\mathrm{A}),\\
\frac{dV_Y}{dI_{REF}} &= -\frac{(10\ \mathrm{k}\Omega)(10 - 1.64)\ \mathrm{k}\Omega}{(20 + 10 + 1.64)\ \mathrm{k}\Omega} = -2.64\ \mathrm{k}\Omega \ \ (-2.64\ \mathrm{mV}/\mu\mathrm{A}).
\end{aligned}
$$

### 第 4 步 — 交点 $V_X = V_Y$

在 $I_{REF} = 0$ 时 $V_Y > V_X$。下列方程确定两条曲线的唯一交点。在交点处 $R_2$ 中没有电流，因此：

- 由 (1)：$I_{D2} = I_{REF}$，因此 $V_X = V_{TH} + \sqrt{2I_{REF}/\beta}$；
- 由 (3)：$V_{DD} - V_Y = R_1I_{REF}$，因此 $V_Y = V_{DD} - R_1I_{REF}$。

交点处的电流满足

$$V_{DD} - R_1I_{REF} = V_{TH} + \sqrt{\frac{2I_{REF}}{\beta}} = V_{GS}(I_{REF}).$$

令交点处 $u=V_X-V_{TH}$。由于此处 $I_{REF}=\beta u^2/2$，交点方程化为
$$
a_cu^2+u-(V_{DD}-V_{TH})=0,\qquad a_c=R_1\frac{\beta}{2}.
$$
示例中 $a_c=(10\ \mathrm{k}\Omega)(2.68\ \mathrm{mA/V^2})/2=13.4\ \mathrm{V}^{-1}$，所以 $(13.4\ \mathrm{V}^{-1})u^2+u-2.30\ \mathrm{V}=0$。取正根得
$$
u=\frac{-1+\sqrt{1+4(13.4\ \mathrm{V}^{-1})(2.30\ \mathrm{V})}}
{2(13.4\ \mathrm{V}^{-1})}\approx0.37866\ \mathrm{V}.
$$
因此 $V_X=V_Y=V_{TH}+u\approx1.07866\ \mathrm{V}$，$I_{REF}=(\beta/2)u^2\approx192.134\ \mu\mathrm{A}$。此处 $V_Y>u$，验证了饱和条件。该结果对应曲线图中的 A 点和第 6 步表中的交点。越过交点后 $V_Y<V_X$，$R_2$ 中的电流从 X 流向 Y。

### 第 5 步 — $M_1$ 进入线性区；$V_Y$ 趋于平坦

当 $V_{DS1} = V_{GS1} - V_{TH}$ 时 $M_1$ 退出饱和，即

$$V_Y = V_X - 0.7\ \mathrm{V}.$$

在边界令 $V_X=V_{TH}+u$、$V_Y=u$。此时 $M_1$ 的漏电流为 $\beta u^2/2$，且 $(V_Y-V_X)/R_2=-V_{TH}/R_2$。代入 (2) 得
$$
\frac{\beta}{2}u^2+\frac{u}{R_1}
-\left(\frac{V_{DD}}{R_1}+\frac{V_{TH}}{R_2}\right)=0.
$$
在示例参数下，上式化为
$$(1.34\ \mathrm{mA/V^2})u^2+(0.10\ \mathrm{mA/V})u-0.37\ \mathrm{mA}=0.$$
两边同乘 $R_1=10\ \mathrm{k}\Omega$，取正根得
$$
u=\frac{-1+\sqrt{1+4(13.4\ \mathrm{V}^{-1})(3.70\ \mathrm{V})}}
{2(13.4\ \mathrm{V}^{-1})}\approx0.48948\ \mathrm{V}.
$$
于是 $V_Y\approx0.48948\ \mathrm{V}$、$V_X\approx1.18948\ \mathrm{V}$，由 (1) 得 $I_{REF}=(\beta/2)u^2+V_{TH}/R_2\approx391.052\ \mu\mathrm{A}$，即图中的 B 点。越过 B 点后，在 (2) 中使用线性区电流式 $I_{D1}=\beta(uV_Y-V_Y^2/2)$。

下图把深线性区的 $M_1$ 近似为电阻 $1/[\beta(V_X-V_{TH})]$。

<!-- diagram: diagram-01.cir -->

线性区的精确负载线及其导数为
$$
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}
=\beta\!\left[(V_X-V_{TH})V_Y-\frac{V_Y^2}{2}\right],\quad
\frac{dV_Y}{dV_X}=\frac{1/R_2-\beta V_Y}{1/R_1+1/R_2+\beta(V_X-V_{TH}-V_Y)}.
$$
分母为正且 $dV_Y/dV_X<1$。由式 (1)，$dI_{REF}/dV_X=g_m+(1-dV_Y/dV_X)/R_2>0$，所以 $V_X$ 继续上升。$V_Y$ 高于 $1/(\beta R_2)$ 时随 $V_X$ 下降，低于它时上升，等于它时保持恒定。在理想模型中令 $V_X$ 增大，负载线的首项给出 $V_Y\to1/(\beta R_2)$。图中参数对应 $1/[(2.68\ \mathrm{mA/V^2})(10\ \mathrm{k}\Omega)]\approx37.3\ \mathrm{mV}$。实际由 $V_{DD}$ 供电的参考电流源受顺从电压限制。

例如，当 $I_{REF}=1.00\ \mathrm{mA}$ 时，先由 (1) 消去 $V_Y$：
$$
V_Y=V_{TH}+u+R_2\left(\frac{\beta}{2}u^2-I_{REF}\right)
=(13.4\ \mathrm{V}^{-1})u^2+u-9.30\ \mathrm{V}.
$$
将该 $V_Y$ 表达式代入 (2)，并使用线性区电流式，得到关于 $u$ 的方程
$$
F(u)=\frac{V_{DD}-V_Y}{R_1}+\frac{V_{TH}+u-V_Y}{R_2}
-\beta\left(uV_Y-\frac{V_Y^2}{2}\right)=0.
$$
在 $u=0.800$ V 和 $0.820$ V 处，$F(u)$ 分别约为 $+0.280$ mA 和 $-0.442$ mA。用二分法得到 $u\approx0.80630\ \mathrm{V}$，从而 $V_X\approx1.50630\ \mathrm{V}$、$V_Y\approx0.21780\ \mathrm{V}$，满足 $0<V_Y<u$。从 $V_{DD}$ 流向 Y 和从 X 流向 Y 的电阻电流分别约为 $0.27822$ mA 和 $0.12885$ mA。将电压代回器件电流式可核验 (1) 与 (2)：
$$
\begin{aligned}
I_{D2}&=\tfrac12\beta u^2\approx0.87115\ \mathrm{mA}
=1.00000\ \mathrm{mA}-0.12885\ \mathrm{mA},\\
I_{D1}&=\beta(uV_Y-V_Y^2/2)\approx0.40707\ \mathrm{mA}
=0.27822\ \mathrm{mA}+0.12885\ \mathrm{mA}.
\end{aligned}
$$

### 第 6 步 — 用于画草图的数值表

对 $\beta = 2.68\ \mathrm{mA/V^2}$ 和 $R_1 = R_2 = 10\ \mathrm{k}\Omega$，用完整的平方律模型求解 (1) 和 (2)：

| $I_{REF}$ (μA) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.927 | 1.618 |
| 100.000 | 1.015 | 1.343 |
| 192.134 | 1.079 | 1.079 |
| 391.052 | 1.189 | 0.489 |
| 1000.000 | 1.506 | 0.218 |
| 2000.000 | 1.868 | 0.156 |

![节点电压 V_X、V_Y 的分段曲线](/q/R255/solution-node-voltages.zh.svg)
