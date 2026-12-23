# 详细步骤 - A422

把量化误差建模为在一个量化台阶内均匀分布的随机变量，由概率密度函数（PDF）求其均方值。对线性斜坡输入做时域计算可以得到同样的结果，并使均匀分布假设更加直观。

### 第 1 步 — 量化误差及其范围

理想舍入量化器把每个输入值 $x$ 映射到最近的量化电平 $Q(x)$，相邻电平间隔为 $\Delta$。只要 $x$ 保持在 ADC 的非过载（满量程）范围内而不发生削波，量化误差

$$
e = x - Q(x)
$$

便始终位于区间 $[-\Delta/2, \, +\Delta/2]$ 内。

### 第 2 步 — 统计模型

若输入信号变化频繁（幅度跨越许多量化电平，且瞬时值与量化判决阈值不相关），则 $e$ 在 $[-\Delta/2, \, +\Delta/2]$ 内取每个值的可能性相同。在该均匀误差模型下，其概率密度函数为

$$
p(e) =
\begin{cases}
\dfrac{1}{\Delta}, & |e| \le \dfrac{\Delta}{2}, \\[6pt]
0, & |e| > \dfrac{\Delta}{2}.
\end{cases}
$$

检验归一化条件与均值可得

$$
\int_{-\Delta/2}^{\Delta/2} p(e)\,de = \int_{-\Delta/2}^{\Delta/2} \frac{1}{\Delta}\,de = 1,
\qquad
\mathrm{E}[e] = \int_{-\Delta/2}^{\Delta/2} e\,p(e)\,de = 0,
$$

其中均值为零由奇函数 $e$ 在对称区间 $[-\Delta/2, \, +\Delta/2]$ 上积分的对称性直接得出。

### 第 3 步 — 量化噪声的均方值与均方根值

量化误差的均方值为 $e$ 的二阶矩：

$$
e_{\mathrm{rms}}^2 = \mathrm{E}[e^2] = \int_{-\Delta/2}^{\Delta/2} e^2\,p(e)\,de
= \frac{1}{\Delta}\left[\frac{e^3}{3}\right]_{-\Delta/2}^{\Delta/2}
= \frac{1}{\Delta}\cdot\frac{2}{3}\left(\frac{\Delta}{2}\right)^3
= \frac{\Delta^2}{12}.
$$

开方即得量化噪声的均方根值（有效值）：

$$
e_{\mathrm{rms}} = \frac{\Delta}{\sqrt{12}} \approx 0.289\,\Delta.
$$

由于均值为零（$\mathrm{E}[e] = 0$），均方值 $e_{\mathrm{rms}}^2 = \Delta^2/12$ 等于方差 $\sigma_e^2$（即 $1\ \Omega$ 归一化量化噪声功率），而均方根值 $e_{\mathrm{rms}} = \Delta/\sqrt{12}$ 等于标准差 $\sigma_e$。

### 第 4 步 — 斜坡输入的时域验证与截断量化器说明

考虑一个未使 ADC 过载的缓慢上升线性斜坡输入，每经过周期 $T$ 上升一个量化台阶 $\Delta$。取 $t = 0$ 位于判决阈值处（相邻两量化电平的中点，此时 $e = -\Delta/2$），则量化误差是以 $T$ 为周期重复的锯齿波：

$$
e(t) = \Delta\left(\frac{t}{T} - \frac{1}{2}\right), \qquad 0 \le t < T.
$$

由对称性可知其时间平均为零。作变量代换 $u = t/T - 1/2$（$du = dt/T$），其平方的时间平均为

$$
e_{\mathrm{rms}}^2 = \frac{1}{T}\int_0^T \Delta^2\left(\frac{t}{T} - \frac{1}{2}\right)^2 dt
= \Delta^2\int_{-1/2}^{1/2} u^2\,du
= \Delta^2\left[\frac{u^3}{3}\right]_{-1/2}^{1/2}
= \frac{\Delta^2}{12},
$$

开方同样得到 $e_{\mathrm{rms}} = \Delta/\sqrt{12}$。该结果与统计推导一致，因为线性锯齿波在 $[-\Delta/2, \, +\Delta/2]$ 内的每个误差值上停留的时间相等。

关于截断量化器的说明：若量化器采用截断（向下取整，使 $Q(x) \le x$）而非舍入，则 $e = x - Q(x)$ 改为在 $[0, \, \Delta]$ 上均匀分布。此时其直流均值为 $\mathrm{E}[e] = \Delta/2$，总均方误差为 $\mathrm{E}[e^2] = \frac{1}{\Delta}\int_0^\Delta e^2\,de = \Delta^2/3$（总均方根值为 $\Delta/\sqrt{3}$）。扣除直流偏移后，零均值交流量化噪声的方差为 $\sigma_e^2 = \mathrm{E}[e^2] - (\mathrm{E}[e])^2 = \Delta^2/3 - \Delta^2/4 = \Delta^2/12$，因此其交流均方根值仍为 $\Delta/\sqrt{12}$。
