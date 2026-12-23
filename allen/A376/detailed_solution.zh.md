# 详细步骤 - A376

将每个输入阶跃表示为输入分辨率 $V_{in}(\min)$ 的 $k$ 倍。在线性、无压摆的两极点模型下，当归一化单位阶跃响应达到 $1/(2k)$ 时，输出变化了其摆幅 $V_{OH}-V_{OL}=A_v(0)V_{in}(\min)$ 的一半。先从两极点传递函数出发，针对给定极点比 $m = p_2/p_1 = 2$ 推导精确阶跃响应，再与小时间抛物线近似比较，最后检验线性假设的物理适用边界。

### 第 1 步 — 过驱动倍数与延迟条件

定义无量纲过驱动倍数 $k = V_{in}/V_{in}(\min)$，其中 $V_{in}(\min) = 0.642\ \mathrm{mV}$：

$$
k = \frac{V_{in}}{V_{in}(\min)}:\qquad
\frac{10\ \mathrm{mV}}{0.642\ \mathrm{mV}} = 15.576 \approx 15.58,\qquad
155.76 \approx 155.8,\qquad
1557.6 \approx 1558 .
$$

对幅值为 $V_{in}$ 的输入阶跃，输出电压的线性变化量为 $\Delta v_{out}(t) = A_v(0)V_{in}\,y(t)$，其中 $y(t)$ 为归一化两极点传递函数 $H(s)/A_v(0)$ 的单位阶跃响应。传播延迟时间 $t_p$ 定义为 $\Delta v_{out}$ 达到满摆幅 $V_{OH}-V_{OL} = A_v(0)V_{in}(\min)$ 一半所需的时刻：

$$
A_v(0)V_{in}\,y(t_p) = \frac{A_v(0)V_{in}(\min)}{2}\quad\Rightarrow\quad y(t_p) = \frac{V_{in}(\min)}{2V_{in}} = \frac{1}{2k} .
$$

### 第 2 步 — 精确的两极点阶跃响应

两个左半平面实极点为 $p_1 = -5\times 10^6\ \mathrm{rad/s}$ 与 $p_2 = -10\times 10^6\ \mathrm{rad/s}$（极点幅值 $|p_1| = 5\times 10^6\ \mathrm{s^{-1}}$、$|p_2| = 10\times 10^6\ \mathrm{s^{-1}}$，极点比 $m = p_2/p_1 = 2$），单位阶跃响应的拉普拉斯变换及部分分式展开为

$$
Y(s) = \frac{1}{s\,(1 + s/|p_1|)(1 + s/|p_2|)}
= \frac{1}{s} - \frac{|p_2|/(|p_2|-|p_1|)}{s+|p_1|} + \frac{|p_1|/(|p_2|-|p_1|)}{s+|p_2|} .
$$

作拉普拉斯反变换并引入无量纲归一化时间 $t_n = |p_1|t$（从而 $|p_2|t = m t_n = 2t_n$），得

$$
y(t) = 1 - \frac{|p_2|e^{-|p_1|t} - |p_1|e^{-|p_2|t}}{|p_2|-|p_1|}
= 1 - 2e^{-t_n} + e^{-2t_n}
= \bigl(1 - e^{-t_n}\bigr)^2 .
$$

令 $y(t_p) = 1/(2k)$，由于 $t_n > 0 \Rightarrow 0 < 1 - e^{-t_n} < 1$，取正平方根得

$$
1 - e^{-t_n} = \frac{1}{\sqrt{2k}},\qquad
t_n = -\ln\!\left(1 - \frac{1}{\sqrt{2k}}\right),\qquad
t_p = \frac{t_n}{|p_1|} .
$$

以 $V_{in} = 10\ \mathrm{mV}$ 为例，用未舍入的中间值 $2k = 31.153$ 计算：

$$
t_n = -\ln\!\left(1 - \frac{1}{\sqrt{31.153}}\right) = 0.19743 \approx 0.1974,\qquad
t_p = \frac{0.19743}{5\times 10^6\ \mathrm{s^{-1}}} = 39.49\ \mathrm{ns} \approx 39.5\ \mathrm{ns} .
$$

同理，对 $100\ \mathrm{mV}$（$2k = 311.53$），$t_n = 0.058325 \approx 0.05833$，$t_p = 11.67\ \mathrm{ns} \approx 11.7\ \mathrm{ns}$；对 $1\ \mathrm{V}$（$2k = 3115.3$），$t_n = 0.018079 \approx 0.01808$，$t_p = 3.616\ \mathrm{ns} \approx 3.62\ \mathrm{ns}$。

### 第 3 步 — 小时间（抛物线）近似

将指数项在 $t \to 0$ 处泰勒展开（因两极点阶跃响应初始斜率为零 $y'(0) = 0$，常数项与一次项相消），得

$$
y(t) = \frac{1}{2}|p_1 p_2|\,t^2 - \frac{1}{6}|p_1 p_2|(|p_1|+|p_2|)\,t^3 + \cdots \approx \frac{1}{2}|p_1 p_2|\,t^2 .
$$

（对 $m = 2$，也可直接由 $(1 - e^{-t_n})^2 = t_n^2 - t_n^3 + \cdots \approx t_n^2 = |p_1|^2 t^2 = |p_1 p_2|t^2/2$ 看出。）令 $\frac{1}{2}|p_1 p_2|t_p^2 = \frac{1}{2k}$，得

$$
t_p \approx \frac{1}{\sqrt{k\,|p_1 p_2|}},\qquad |p_1 p_2| = (5\times 10^6)(10\times 10^6) = 5\times 10^{13}\ \mathrm{s^{-2}} .
$$

写成无量纲归一化延迟时间 $t_{pn} = |p_1|t_p$ 为

$$
t_{pn} = |p_1|t_p \approx \frac{1}{\sqrt{mk}} = \sqrt{\frac{m'}{k}},
$$

其中 $m = p_2/p_1 = 2$（等价于 Allen & Holberg 教材中互为倒数的记法 $m' = \tau_2/\tau_1 = p_1/p_2 = 0.5$）。对 $10\ \mathrm{mV}$：

$$
t_p \approx \frac{1}{\sqrt{15.576 \times 5\times 10^{13}\ \mathrm{s^{-2}}}} = 35.83\ \mathrm{ns} \approx 35.8\ \mathrm{ns},\qquad
t_{pn} = \frac{1}{\sqrt{2 \times 15.576}} = 0.1792 \approx 0.179 .
$$

由于对任意 $t_n > 0$ 均有 $1 - e^{-t_n} < t_n$（三次项 $-t_n^3$ 为负），精确响应的上升速度略慢于抛物线，因此抛物线近似总是略微低估 $t_p$。随着 $k$ 增大，$t_n$ 减小，相对误差按 $\approx 1/(2\sqrt{2k})$ 收敛（从 $10\ \mathrm{mV}$ 时的 $-9.3\%$ 降至 $100\ \mathrm{mV}$ 时的 $-2.9\%$ 和 $1\ \mathrm{V}$ 时的 $-0.9\%$）。

### 第 4 步 — 结果汇总与适用性检验

| $V_{in}$ | $k$ | $t_n$（精确值） | $t_p$（精确值） | $t_{pn}$（抛物线近似） | $t_p$（抛物线近似） |
|---|---|---|---|---|---|
| $10\ \mathrm{mV}$ | $15.58$ | $0.1974$ | $39.5\ \mathrm{ns}$ | $0.179$ | $35.8\ \mathrm{ns}$ |
| $100\ \mathrm{mV}$ | $155.8$ | $0.05833$ | $11.7\ \mathrm{ns}$ | $0.0567$ | $11.3\ \mathrm{ns}$ |
| $1\ \mathrm{V}$ | $1558$ | $0.01808$ | $3.62\ \mathrm{ns}$ | $0.0179$ | $3.58\ \mathrm{ns}$ |

线性两极点传播延迟大致按 $1/\sqrt{k}$ 减小（随过驱动增大而减小的速度远慢于单极点系统的 $\sim 1/k$）。以上结果均假设线性、无压摆响应；对较大的输入，实际比较器很可能受压摆率限制（且在 $1\ \mathrm{V}$ 时输入差分对已完全切换），因此 $100\ \mathrm{mV}$ 和 $1\ \mathrm{V}$ 的延迟值只是下限。
