# 详细步骤 - A465

把所有输出电平用 6 位 DAC 的 LSB 表示成 $x$ 的函数。相邻码字间的台阶只有两类：八个码字一组的组内台阶和组间跳变台阶，因此总体 DNL 是两个简单的 $x$ 函数幅值中较大的一个；令其等于 $1\,\mathrm{LSB}$，取最大的根。

### 第 1 步 — 以 LSB 表示的输出

令 $1\,\mathrm{LSB}=V_{REF}/64$，码字为 $k=8m+n$（$m=4b_0+2b_1+b_2\in\{0,\dots,7\}$ 为 MSB 子 DAC 数值，$n=4b_3+2b_4+b_5\in\{0,\dots,7\}$ 为 LSB 子 DAC 数值）：

$$
v_{OUT}=\frac{m}{8}V_{REF}+\frac{n}{8}\cdot\frac{V_{REF}}{x}=\left(8m+\frac{8n}{x}\right)\mathrm{LSB}.
$$

当 $x=8$ 时它化简为 $k\,\mathrm{LSB}$，即理想 6 位 DAC 特性。

### 第 2 步 — 两类台阶的 DNL

$$
\begin{aligned}
\text{组内 }(n\to n+1):&\quad \Delta v_g=\frac{8}{x}\,\mathrm{LSB},&\quad \mathrm{DNL}_g&=\left(\frac{8}{x}-1\right)\mathrm{LSB},\\
\text{组间跳变 }(n=7\to 0,\ m\to m+1):&\quad \Delta v_t=\left(8-\frac{56}{x}\right)\mathrm{LSB},&\quad \mathrm{DNL}_t&=\left(7-\frac{56}{x}\right)\mathrm{LSB}.
\end{aligned}
$$

由于每个 MSB 增量包含 7 个组内台阶和 1 个组间跳变台阶，总和恒为 $8\,\mathrm{LSB}$，两类 DNL 恒满足 $\mathrm{DNL}_t = -7\,\mathrm{DNL}_g$。因此对所有 $x \neq 0$ 都有 $|\mathrm{DNL}_t| = 7|\mathrm{DNL}_g| \ge |\mathrm{DNL}_g|$，该 DAC 的总体 DNL 始终由组间跳变决定：

$$
\mathrm{DNL}=\max\!\left(|\mathrm{DNL}_g|,\,|\mathrm{DNL}_t|\right)=|\mathrm{DNL}_t|=\left|7-\frac{56}{x}\right|\mathrm{LSB}.
$$

### 第 3 步 — DNL 达到 1 LSB 之处

两式在 $x=8$ 时都为零。当 $x>8$ 时，组间 DNL 为正并随 $x$ 单调增大，而对所有 $x>4$ 都有 $|\mathrm{DNL}_g|<1\,\mathrm{LSB}$。组间 DNL 在下式处达到 $+1\,\mathrm{LSB}$：

$$
7-\frac{56}{x}=1\quad\Longrightarrow\quad x=\frac{56}{6}=\frac{28}{3}\approx 9.33,
$$

此时组内 DNL 仅为 $\mathrm{DNL}_g = (8/(28/3)-1)\,\mathrm{LSB} = -\frac{1}{7}\,\mathrm{LSB} \approx -0.14\,\mathrm{LSB}$。当 $x<8$ 时，组间 DNL 变为负值，在 $7-56/x=-1$ 即 $x=7$ 处达到 $-1\,\mathrm{LSB}$（此时 $\mathrm{DNL}_g = (8/7-1)\,\mathrm{LSB} = +\frac{1}{7}\,\mathrm{LSB} \approx +0.14\,\mathrm{LSB}$，$\Delta v_t = 0\,\mathrm{LSB}$）。对所有 $x < 7$（含 $x < 0$），均有 $|\mathrm{DNL}_t| > 1\,\mathrm{LSB}$；特别地，在使 $\mathrm{DNL}_g = +1\,\mathrm{LSB}$ 的 $x = 4$ 处，组间跳变 DNL 已达 $-7\,\mathrm{LSB}$。因此 $7\le x\le 28/3\approx 9.33$ 时 $|\mathrm{DNL}|\le 1\,\mathrm{LSB}$。

| $x$ | $\mathrm{DNL}_g$（LSB） | $\mathrm{DNL}_t$（LSB） |
|---|---|---|
| $7$ | $+1/7 \approx +0.14$ | $-1$ |
| $8$ | $0$ | $0$ |
| $28/3 \approx 9.33$ | $-1/7 \approx -0.14$ | $+1$ |

引起 $1\,\mathrm{LSB}$ DNL 的最大除数为 $x=28/3\approx 9.33$；更大的 $x$ 会使组间跳变处的 DNL 超过 $1\,\mathrm{LSB}$。
