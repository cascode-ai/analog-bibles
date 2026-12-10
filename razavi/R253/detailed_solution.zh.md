# 详细步骤 - R253

**思路：** $V_1$ 是右侧电路的“电源”：它经 $R_1$ 向 Y 供电，同时也是 $M_3$ 的漏极电压。在 $M_3$ 截止期间，X 处是由固定的 $I_{REF}$ 供电的二极管，因此 $V_X$ 恒定，而 Y 是由 $V_1$ 经 $R_1$ 供电的镜像器件的漏极。$M_3$ 是从 Y 到 X 的跟随器，只有当 Y 比 X 高出一个阈值电压（threshold voltage）时才导通，随后形成一个抑制 Y 上升的负反馈环路（$Y \to M_3 \to X \to M_1 \to Y$）。下面让 $V_1$ 从低到高依次经过这些区域进行分析。

### 第 1 步 — 节点方程

令三只相同 NMOS 的跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，假设顶轨接教材默认电源 $V_{DD}=3\ \mathrm{V}$ 的 $I_{REF}$ 为理想电流源，并先忽略沟道长度调制（$\lambda=0$）作一阶草图。令 $a = \sqrt{2I_{REF}/\beta}$（流过 $I_{REF}$ 所需的过驱动电压），$V_{X0} = 0.7 + a$。衬底接地时，$M_3$（源极在 X）的阈值电压为

$$V_{TH3}(V_X) = 0.7 + 0.45\left(\sqrt{0.9 + V_X} - \sqrt{0.9}\right) .$$

X 点的基尔霍夫电流定律（KCL）方程：$I_{REF} + I_{D3} = I_{D2} = \frac{\beta}{2}(V_X - 0.7)^2$。Y 点的 KCL 方程：$\dfrac{V_1 - V_Y}{R_1} = I_{D1}$。

$M_3$ 何时能够导通？ 电流从 $V_1$ 经 $R_1$ 流入 Y，因此 $V_Y \le V_1$。若 $V_1 < V_X$，$M_3$ 的源极是接 $V_1$ 的那一端，$V_{GS3} = V_Y - V_1 \le 0$：截止。若 $V_1 > V_X$，源极是 X，$M_3$ 只有在下式成立时才导通：

$$V_Y - V_X > V_{TH3}(V_X) ,$$

此时它处于饱和（由于 $V_1 \ge V_Y$，$V_{DS3} = V_1 - V_X \ge V_Y - V_X - V_{TH3}$）。

### 第 2 步 — $M_3$ 截止期间：$V_X$ 恒定

由于 $I_{D3} = 0$，二极管恰好流过 $I_{REF}$：

$$V_X = V_{X0} = 0.7 + a = 0.7 + \sqrt{\frac{2I_{REF}}{\beta}}.$$

### 第 3 步 — $M_3$ 截止时的 $V_Y$

$M_1$ 的过驱动电压为 $a$；它是否饱和取决于 $V_1$ 给它留下多少电压。

(a) $V_1$ 较小：$M_1$ 处于线性区。 由 $I_{D1} = \beta(aV_Y - \tfrac12V_Y^2)$，

$$\frac{V_1 - V_Y}{R_1} = \beta\left(aV_Y - \tfrac12V_Y^2\right).$$

乘以 $R_1$ 后整理成关于 $V_Y$ 的二次方程，取较小根并将分子有理化：
$$
\frac{\beta R_1}{2}V_Y^2-(1+\beta R_1a)V_Y+V_1=0,\qquad
V_Y=\frac{2V_1}{1+\beta R_1a+\sqrt{(1+\beta R_1a)^2-2\beta R_1V_1}}.
$$
当 $0\le V_1\le a+R_1I_{REF}$ 时，左侧电阻电流随 $V_Y$ 增大而减小，线性区器件电流随之增大，两者在 $[0,a]$ 内有唯一交点。

因此 $V_Y$ 是 $V_1$ 的一部分，$dV_Y/dV_1 = 1/[1 + \beta R_1(a - V_Y)]$：它从 $1/(1 + \beta R_1a)$ 开始（$M_1$ 相当于电阻 $1/(\beta a)$，与 $R_1$ 构成分压器），并在 $V_Y \to a$ 时增大到 1。

(b) $M_1$ 饱和（$V_Y \ge a$）：$M_1$ 复制 $I_{REF}$，因此

$$V_Y = V_1 - R_1I_{REF} \qquad(\text{斜率为 } 1),$$

该关系从 $V_1 = R_1I_{REF} + a$ 开始成立。

### 第 4 步 — $M_3$ 导通

由 $V_X = V_{X0}$ 和 $V_Y = V_1 - R_1I_{REF}$，条件 $V_Y - V_X = V_{TH3}(V_X)$ 给出

$$V_{1,on} = V_{X0} + V_{TH3}(V_{X0}) + R_1I_{REF} .$$

此边界一定高于 $M_1$ 的饱和边界，因为 $V_{X0}+V_{TH3}(V_{X0})>a$。

### 第 5 步 — $M_3$ 导通后：负反馈抑制 $V_Y$ 的上升

$M_3$ 的电流与 $I_{REF}$ 一起流入 $M_2$，因此 $V_X$ 略有上升；$M_1$ 镜像这一更大的电流，$R_1$ 上的压降增大，Y 被拉回：Y 只能以环路所允许的速度上升，且 $V_Y = V_X + V_{GS3}$。

令 $u=V_X-V_{TH0}$。由 X 点 KCL 得 $I_{D3}=\beta(u^2-a^2)/2$。$M_3$ 饱和，故其过驱动为 $w=\sqrt{u^2-a^2}$，且 $V_Y=V_X+V_{TH3}(V_X)+w>V_X-V_{TH0}=u$。因此在整个导通段，$M_1$ 的漏源电压都高于过驱动，$I_{D1}=\beta u^2/2$。将此代入 Y 点 KCL 得

$$V_Y = V_X + V_{TH3}(V_X) + w, \qquad V_1 = V_Y + \frac{\beta R_1}{2}u^2 .$$

体效应阈值对 $V_X$ 的导数为

$$\frac{dV_{TH3}}{dV_X}
=\frac{0.45\ \mathrm V^{1/2}}{2\sqrt{0.9\ \mathrm V+V_X}}.$$

对 $u$ 求导（$dV_X = du$，$dw/du = u/w$）：

$$
\begin{aligned}
dV_Y &= D\,du, & D &= 1 + \frac{dV_{TH3}}{dV_X} + \frac{u}{w},\\
dV_1 &= dV_Y + \beta R_1u\,du = (D + \beta R_1u)\,du ,
\end{aligned}
$$

$$\frac{dV_X}{dV_1} = \frac{1}{D + \beta R_1u}, \qquad \frac{dV_Y}{dV_1} = \frac{D}{D + \beta R_1u} .$$

从导通侧趋近边界时，$w\to0$、$D\to\infty$，因此 $V_Y$ 的斜率趋于 1，$V_X$ 的斜率趋于 0，与截止侧平滑相接。

令 $\Delta u=u-a=V_X-V_{X0}$。对 $a>0$，$w=\sqrt{2a\Delta u+(\Delta u)^2}\sim\sqrt{2a\Delta u}$。在参数方程中减去导通边界的值，得到
$$
V_1-V_{1,on}
=w+\left[1+\left.\frac{dV_{TH3}}{dV_X}\right|_{V_{X0}}+\beta R_1a\right]\Delta u
+O\big((\Delta u)^2\big).
$$
含 $\Delta u$ 的项相对于 $w$ 为高阶项，因此 $V_1-V_{1,on}\sim w$。平方并反解即得 $\Delta u\sim(V_1-V_{1,on})^2/(2a)$。导通后 $0<dV_Y/dV_1<1$，且 $V_X$ 上升。$R_1$ 较大时，增加的电流产生更大的电阻压降，钳位作用更强。

### 第 6 步 — 在 $0 < V_1 < 3$ V 内会出现哪些区域

- 若 $R_1I_{REF} + a \ge 3$ V，$M_1$ 始终不饱和：只出现区域 (a)。
- 若 $R_1I_{REF}+a<3\ \mathrm{V}$ 而 $V_{1,on}\ge3\ \mathrm{V}$，$M_3$ 始终不导通：扫描在区域 (b) 中结束，$V_X$ 保持恒定。
- 否则三个区域都会出现。

### 第 7 步 — 数值示例

取示例参数 $I_{REF} = 100\ \mu$A、$\beta = 2.68\ \mathrm{mA/V^2}$（对应 $W/L = 10/0.5$ 与典型示意值 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$）、$R_1 = 3\ \mathrm{k}\Omega$：

$$
\begin{aligned}
a &= \sqrt{2(0.1\ \mathrm{mA})/(2.68\ \mathrm{mA/V^2})} = 0.273\ \mathrm{V}, \qquad V_X = 0.973\ \mathrm{V},\\
V_{TH3}(0.973\ \mathrm{V}) &= 0.7 + 0.45(\sqrt{1.873} - 0.9487) = 0.889\ \mathrm{V},\\
\text{初始斜率} &= 1/(1 + \beta R_1a) = 1/(1 + 2.20) = 0.31,\\
M_1\ \text{饱和时的}\ V_1 &= 0.3 + 0.273 = 0.57\ \mathrm{V},\\
V_{1,on} &= 0.973 + 0.889 + 0.3 = 2.16\ \mathrm{V} .
\end{aligned}
$$

以 $V_1=0.250\ \mathrm V$ 为例，第 3 步的小根使用 $1+\beta R_1a\approx3.19636$，得 $V_Y\approx0.08794\ \mathrm V<a$，验证了线性区条件。下表给出各段的代表点。

| $V_1$ (V) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.973 | 0.000 |
| 0.250 | 0.973 | 0.088 |
| 0.573 | 0.973 | 0.273 |
| 1.500 | 0.973 | 1.200 |
| 2.162 | 0.973 | 1.862 |
| 2.500 | 1.021 | 2.086 |
| 3.000 | 1.110 | 2.326 |

若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），$M_3$ 截止期间 $V_X$ 仍严格恒定（本例约 $0.961\ \mathrm{V}$，相对 $\lambda=0$ 的 $0.973\ \mathrm{V}$），$M_1$ 饱和段 $V_Y$ 的斜率由 1 略降为 $1/(1+R_1/r_{o1})\approx0.973$，三段曲线定性形态保持不变。

![节点电压 V_X、V_Y 的分段曲线](/q/R253/solution-node-voltages.zh.svg)

