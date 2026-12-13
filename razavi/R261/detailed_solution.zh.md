# 详细步骤 - R261

**思路：** 与 $\gamma = 0$ 的情况一样，沿偏置网络把 $V_{DS2}$ 写成各栅源电压之和，同时对每个源极高于地的晶体管采用计入体效应的阈值电压 $V_{TH}(V_{SB})$。由于体效应压低 $V_{DS2} < V_{ov2}$，将 $M_2$ 推入线性区并显著放大负电流失配，下文先推导一般工作区表达式与线性区电流比，再结合代表性设计进行数值验证（具体百分比取决于题目未指定的器件尺寸、偏置电流与输出电压）。

### 第 1 步 — 电压环路与 $\gamma = 0$ 的出发点

把 $M_2$ 的漏极（即 $M_3$ 的源极）称为节点 B，其电位记为 $V_B = V_{DS2}$。由于 $M_1$ 与 $M_2$ 完全相同、源极接地且共栅于节点 $X$，两者具有相同的过驱动电压 $V_{ov1} = V_{ov2} = V_{ov}$。沿着由各栅源电压构成的环路（$M_0$ 和 $M_1$ 为二极管连接，$M_4$ 为驱动 $M_3$ 栅极的源极跟随器）：

$$V_{DS2} = V_B = \underbrace{V_{GS1} + V_{GS0}}_{V_{b1}} - V_{GS4} - V_{GS3}.$$

当 $\gamma = 0$ 时：$V_{GS3} \approx V_{GS0}$，$V_{GS4} \approx V_{TH0}$，因此 $V_{DS2} \approx V_{GS1} - V_{TH0} = V_{ov}$，$M_2$ 处于饱和区边缘。此时唯一的误差来自沟道长度调制（channel-length modulation）：

$$\frac{I_{out}}{I_{REF}} - 1 = \frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS1}} - 1 \approx -\frac{\lambda V_{TH0}}{1 + \lambda V_{GS1}}.$$

代入表 2.1 参数（$\lambda = 0.1\ \mathrm{V}^{-1}$，$V_{TH0} = 0.7\ \mathrm{V}$）以及第 4 步代表性设计的偏置 $V_{GS1} = 0.885\ \mathrm{V}$，该失配约为 $-6.4\%$。

### 第 2 步 — 体效应使哪些阈值电压升高

衬底接地时，源极电压为 $s$ 的晶体管阈值电压为

$$V_{TH}(s) = V_{TH0} + \gamma\left(\sqrt{2|\phi_F| + s} - \sqrt{2|\phi_F|}\right),$$

其中由表 2.1 得 $V_{TH0} = 0.7\ \mathrm{V}$（`VTO`）、$\gamma = 0.45\ \mathrm{V}^{1/2}$（`GAMMA`）、$2|\phi_F| = 2\Phi_F = 0.9\ \mathrm{V}$（`PHI`）。

$M_1$ 和 $M_2$ 的源极接地。$M_0$（源极在 $X$，$V_X = V_{GS1} \approx 0.9\ \mathrm{V}$）的阈值电压升高是有利的，它抬高了 $V_{b1}$；$M_4$（源极在 $V_{G3} \approx 1\ \mathrm{V}$）和 $M_3$（源极在 B，$V_B = V_{DS2} \approx 0.15\ \mathrm{V}$）的阈值电压升高则是不利的，它们使 $M_3$ 的栅极和源极电压降低。$M_4$ 的源极电压在三者中最高，因此预计净效果是使 $V_{DS2}$ 降低。

### 第 3 步 — $V_{DS2}$ 的一般表达式

把每个栅源电压写成阈值电压与过驱动电压之和：

$$V_{GS1} = V_{TH0} + V_{ov1}, \quad V_{GS0} = V_{TH}(V_X) + V_{ov0}, \quad V_{GS4} = V_{TH}(V_{G3}) + V_{ov4}, \quad V_{GS3} = V_{TH}(V_B) + V_{ov3}.$$

代入 $V_{DS2} = V_{GS1} + V_{GS0} - V_{GS4} - V_{GS3}$：

$$V_{DS2} = V_{ov1} + (V_{ov0} - V_{ov3}) - V_{ov4} + \left[V_{TH0} + V_{TH}(V_X) - V_{TH}(V_{G3}) - V_{TH}(V_B)\right].$$

方括号中的四个 $V_{TH0}$ 项相互抵消（两正两负），$\sqrt{2|\phi_F|}$ 项也同样抵消，只剩下一项：

$$
\begin{aligned}
\left[\ \cdot\ \right] &= \gamma\left[\sqrt{2|\phi_F| + V_X} - \sqrt{2|\phi_F| + V_{G3}} - \sqrt{2|\phi_F| + V_B} + \sqrt{2|\phi_F|}\right]\\
&= -\gamma\left\{\left[\sqrt{2|\phi_F| + V_{G3}} - \sqrt{2|\phi_F| + V_X}\right] + \left[\sqrt{2|\phi_F| + V_B} - \sqrt{2|\phi_F|}\right]\right\}.
\end{aligned}
$$

因此

$$V_{DS2} = V_{ov1} + (V_{ov0} - V_{ov3}) - V_{ov4} - \gamma\left\{\left[\sqrt{2|\phi_F| + V_{G3}} - \sqrt{2|\phi_F| + V_X}\right] + \left[\sqrt{2|\phi_F| + V_B} - \sqrt{2|\phi_F|}\right]\right\}.$$

- $V_{ov4}$ 非常小（$M_4$ 很宽，$I_1$ 很小）。
- $V_{ov0} - V_{ov3}$ 很小：$M_0$ 和 $M_3$ 的电流相近，因此它们的过驱动电压只因 $\lambda$ 和电流差异而略有不同。
- 两个方括号内的根式差都为正，因为 $V_{G3} > V_X$ 且 $V_B > 0$。事实上，由 $V_{b1} = V_X + V_{GS0} = V_{G3} + V_{GS4}$ 可得
  $$V_{G3} - V_X = (V_{ov0} - V_{ov4}) - \left[V_{TH}(V_{G3}) - V_{TH}(V_X)\right].$$
  由于 $M_4$ 很宽且偏置电流很小（$V_{ov0} > V_{ov4}$），而 $V_{TH}(s)$ 随 $s$ 严格单调递增，若假设 $V_{G3} \le V_X$，则右式为正而左式非正，矛盾；因此必有 $V_{G3} > V_X$。

由此可见，体效应的净贡献为负，将 $V_{DS2} = V_B$ 拉低到 $V_{ov1} = V_{ov2}$ 以下，从而把 $M_2$ 推入线性区（在典型设计中 $V_{ov4} > 0$，且较小的过驱动差 $V_{ov0} - V_{ov3}$ 不足以抵消体效应压降，下例将作定量验证）。

### 第 4 步 — 代表性设计的数值

先将题面表 2.1 中的工艺参数换算为 $\mu_n C_{ox}$：由 `UO` 得 $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$，由 `TOX` 得 $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$；取 $\varepsilon_{ox} = 3.9\varepsilon_0 = 3.9\times 8.854\times 10^{-12}\ \mathrm{F/m} \approx 3.45\times 10^{-11}\ \mathrm{F/m}$，则

$$\mu_n C_{ox} = \frac{\mu_n \varepsilon_{ox}}{t_{ox}} = \frac{(0.035\ \mathrm{m^2/(V\cdot s)})(3.45\times 10^{-11}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 134\ \mu\mathrm{A/V^2}.$$

定义 $\beta = \mu_n C_{ox}(W/L)$。采用与 $\gamma = 0$ 情况相同的代表性设计：$I_{REF} = 100\ \mu\mathrm{A}$；$M_0$–$M_3$ 的 $W/L = 20/0.5 = 40$，因此 $\beta = (134\ \mu\mathrm{A/V^2})(40) = 5.36\ \mathrm{mA/V^2}$；$M_4$ 的 $W/L = 200/0.5 = 400$，偏置电流 $I_1 = 5\ \mu\mathrm{A}$；$V_{DD} = 3\ \mathrm{V}$；输出电压 $V_{out} = 2\ \mathrm{V}$；$\lambda = 0.1\ \mathrm{V^{-1}}$。

$M_1$（源极接地，二极管连接）：结合 $V_{GS1} = V_{TH0} + V_{ov1}$，由 $100\ \mu\mathrm{A} = \tfrac12\beta V_{ov1}^2(1 + \lambda V_{GS1})$ 得

$$V_{ov1} = V_{ov2} = 0.185\ \mathrm{V}\ (0.18515\ \mathrm{V}), \qquad V_{GS1} = V_X = 0.885\ \mathrm{V}.$$

$M_0$（源极在 $X$）：结合 $V_{GS0} = V_{TH}(V_X) + V_{ov0}$ 与 $100\ \mu\mathrm{A} = \tfrac12\beta V_{ov0}^2(1 + \lambda V_{GS0})$ 得

$$
\begin{aligned}
V_{TH}(0.885) &= 0.7 + 0.45\left(\sqrt{1.785} - \sqrt{0.9}\right) = 0.7 + 0.45(1.336 - 0.949) = 0.874\ \mathrm{V},\\
V_{ov0} &= 0.184\ \mathrm{V},\\
V_{GS0} &= 0.874 + 0.184 = 1.058\ \mathrm{V}, \qquad V_{b1} = 0.885 + 1.058 = 1.943\ \mathrm{V}.
\end{aligned}
$$

$M_4$（源极在 $V_{G3}$，通过迭代求得）：此处 $\beta_4 = \mu_n C_{ox}(200/0.5) = 10\beta = 53.6\ \mathrm{mA/V^2}$。取 $V_{G3} \approx 1.032\ \mathrm{V}$，则 $V_{DS4} = V_{DD} - V_{G3} = 3 - 1.032 = 1.968\ \mathrm{V} \approx 1.97\ \mathrm{V}$，代入得

$$
\begin{aligned}
V_{TH}(1.032) &= 0.7 + 0.45\left(\sqrt{1.932} - 0.949\right) = 0.7 + 0.45(1.390 - 0.949) = 0.899\ \mathrm{V},\\
V_{ov4} &= \sqrt{\frac{2(5\ \mu\mathrm{A})}{(53.6\ \mathrm{mA/V^2})(1 + 0.1\times 1.97)}} = 0.0125\ \mathrm{V},\\
V_{GS4} &= 0.899 + 0.0125 = 0.911\ \mathrm{V}, \qquad V_{G3} = 1.943 - 0.911 = 1.032\ \mathrm{V}.
\end{aligned}
$$

结果与所设的 $V_{G3} = 1.032\ \mathrm{V}$ 一致（迭代收敛），因此 $M_4$ 使电平下移 0.91 V，而不是 0.71 V。

$M_2$ 与 $M_3$：试取 $M_2$ 在线性区、$M_3$ 饱和，由 $I_{D3} = I_{D2}$ 约去共同的 $\beta$ 得

$$\tfrac{1}{2}\left[V_{G3} - V_B - V_{TH}(V_B)\right]^2\left[1 + \lambda(V_{out} - V_B)\right] = \left(V_{ov2}V_B - \tfrac{1}{2}V_B^2\right)(1 + \lambda V_B).$$

在 $0 < V_B < V_{ov2} = 0.18515\ \mathrm{V}$ 内二分求得 $V_B = V_{DS2} = 0.13599\ \mathrm{V}$，此时 $V_{TH}(V_B) = 0.731\ \mathrm{V}$，$V_{ov3} = V_{G3} - V_B - V_{TH}(V_B) = 0.165\ \mathrm{V}$。校核饱和条件：$M_3$ 的 $V_{DS3} = V_{out} - V_B = 1.864\ \mathrm{V} > V_{ov3} = 0.165\ \mathrm{V}$，$M_4$ 的 $V_{DS4} = 1.968\ \mathrm{V} > V_{ov4} = 0.0125\ \mathrm{V}$，两管均饱和，且 $M_2$ 确实处于线性区。

用第 3 步的公式验算：

$$
\begin{aligned}
\sqrt{0.9 + 1.032} - \sqrt{0.9 + 0.885} &= 1.390 - 1.336 = 0.054\ \mathrm{V^{1/2}},\\
\sqrt{0.9 + 0.136} - \sqrt{0.9} &= 1.018 - 0.949 = 0.069\ \mathrm{V^{1/2}},\\
\gamma\{\cdots\} &= 0.45\times 0.123 = 0.055\ \mathrm{V}\ (55.38\ \mathrm{mV}),\\
V_{DS2} &= 0.185 + (0.184 - 0.165) - 0.0125 - 0.055 = 0.136\ \mathrm{V}.
\end{aligned}
$$

结果与上述数值解一致。从阈值电压的角度看：$M_0$ 的阈值电压升高 0.174 V（有利），$M_4$ 的升高 0.199 V，$M_3$ 的升高 0.031 V（均不利），净损失 55.38 mV。计入各管过驱动后，实际距饱和边界差 49.16 mV：由于 $V_{DS2} = 0.136\ \mathrm{V} < V_{ov2} = 0.185\ \mathrm{V}$，$M_2$ 处于线性区。

### 第 5 步 — $M_2$ 处于线性区时的电流比

$M_1$ 饱和而 $M_2$ 处于线性区，两者的过驱动电压同为 $V_{ov}$。为使模型连续，在两个区域中都保留 $(1 + \lambda V_{DS})$ 因子：

$$I_{REF} = \frac{\beta}{2}V_{ov}^2(1 + \lambda V_{GS1}), \qquad I_{out} = \beta\left(V_{ov}V_{DS2} - \tfrac12V_{DS2}^2\right)(1 + \lambda V_{DS2}).$$

两式相除，并令 $x = V_{DS2}/V_{ov}$：

$$\frac{I_{out}}{I_{REF}} = \frac{2V_{ov}V_{DS2} - V_{DS2}^2}{V_{ov}^2}\cdot\frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS1}} = (2x - x^2)\,\frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS1}}.$$

因子 $2x - x^2$ 在边缘处（$x = 1$）等于 1，当 $x$ 降到 1 以下时下降得越来越快，因此一旦 $V_{DS2}$ 低于 $V_{ov}$，误差就迅速增大。

数值：

$$
\begin{aligned}
x &= \frac{0.136}{0.185} = 0.735, \qquad 2x - x^2 = 1.470 - 0.540 = 0.930,\\
\frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS1}} &= \frac{1.0136}{1.0885} = 0.931,\\
\frac{I_{out}}{I_{REF}} &= 0.930\times 0.931 = 0.866 \quad\Longrightarrow\quad I_{out} \approx 86.6\ \mu\mathrm{A}.
\end{aligned}
$$

保留完整精度计算得 $I_{out} = 86.55\ \mu\mathrm{A}$（偏低 13.45%，而相同设计下 $\gamma = 0$ 时为 −6.42%）。输出电压在 1.5 V 到 3 V 之间变化时，$V_{DS2}$ 略有变化（通过 $M_3$ 的 $\lambda$），得到 $I_{out} = 85.9$–$87.7\ \mu\mathrm{A}$（偏低 12.3–14.1%）。

另一个等价的精确形式（只要 $M_0$ 和 $M_3$ 饱和就成立）比较的是两个上方器件，它们分别流过 $I_{REF}$ 和 $I_{out}$：

$$
\begin{aligned}
\frac{I_{out}}{I_{REF}} &= \left(\frac{V_{ov3}}{V_{ov0}}\right)^2\frac{1 + \lambda V_{DS3}}{1 + \lambda V_{DS0}} \\
&= \left(\frac{0.1650}{0.1837}\right)^2\frac{1 + 0.1(2 - 0.136)}{1 + 0.1(1.058)} = 0.807\times\frac{1.186}{1.106} = 0.866,
\end{aligned}
$$

与上面按 $M_2$/$M_1$ 线性区公式求得的结果一致。

### 结果

当 $\gamma \ne 0$ 时：

$$V_{DS2} = V_{ov1} + (V_{ov0} - V_{ov3}) - V_{ov4} - \gamma\left\{\left[\sqrt{2|\phi_F| + V_{G3}} - \sqrt{2|\phi_F| + V_X}\right] + \left[\sqrt{2|\phi_F| + V_B} - \sqrt{2|\phi_F|}\right]\right\} < V_{ov2}.$$

由于体效应对 $M_4$ 阈值电压（源极电位约 1 V）的抬升大于对 $M_0$ 的抬升，且同时抬高 $M_3$ 的阈值电压，$V_{DS2}$ 被压低到饱和区边缘以下，$M_2$ 进入线性区。在上述 2 V 代表性算例中，阈值项贡献 55.38 mV，计入各管过驱动后实际距饱和边界差 49.16 mV。当 $M_2$ 处于线性区时，

$$\frac{I_{out}}{I_{REF}} \approx \left[2\frac{V_{DS2}}{V_{ov}} - \left(\frac{V_{DS2}}{V_{ov}}\right)^2\right]\frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS1}}.$$

因此负电流失配比 $\gamma = 0$ 时大得多（通常偏低 10–15%）：本例输出为 $I_{out} = 86.55\ \mu\mathrm{A}$，偏低 13.45%；相同参数下令 $\gamma = 0$ 得偏低 6.42%。$M_2$ 进入线性区也会降低共源共栅输出电阻。

**常见错误：** 沿用 $\gamma = 0$ 时 $M_2$ 处于饱和区边缘的前提，并给出 6–7% 的误差。这个边缘是按 $V_{GS4} \approx 0.7\ \mathrm{V}$ 设计的；由于 $M_4$ 的源极电压约为 1 V，体效应使其阈值电压升高约 0.2 V，这一前提不再成立。

**常见错误：** 以为 $M_0$ 的阈值电压也会升高，从而得出体效应使 $V_{DS2}$ 升高或消除误差的结论。$M_0$ 的源极电压（0.885 V）低于 $M_4$ 的（1.03 V），而且 $M_3$ 的阈值电压也会升高，因此 $V_{DS2}$ 的净变化为负。

**常见错误：** 在 $V_{DS2} < V_{ov}$ 之后仍使用 $M_2$ 的饱和区方程 $\tfrac{\beta}{2}V_{ov}^2(1 + \lambda V_{DS2})$。这只会预测出略大一些的 $\lambda$ 误差；而在线性区中，电流按 $2x - x^2$ 下降，这才是误差的主要来源。
