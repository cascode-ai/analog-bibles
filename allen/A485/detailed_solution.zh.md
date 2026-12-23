# 详细步骤 - A485

每个转换步骤都把 $C_1$ 上的预充电电压与 $C_2$ 上的累积电压 $v_{C2}$ 求平均。由于 $S_2$ 断开会使每个 1 位对应的 $v_{C1}$ 降低 $10\%$（而 0 位通过 $S_3$ 放电到 $0$ V），该电路表现为一个纯粹的 $-10\%$ 增益误差。先对任意 $n$ 位码字写出输出表达式以严格证明全 1 为最坏情况，再将最坏情况的误差幅值与 $n$ 位转换器的 $\tfrac12$ LSB 进行比较。

### 第 1 步 — 电荷再分配递推关系

设 $v_k$ 表示转换完第 $k$ 位后 $C_2$ 两端的输出电压 $v_{C2}$，初始时 $S_4$ 使 $C_2$ 放电，故 $v_0 = 0$。在第 $k$ 步（$k = 1, \dots, n$，转换二进制位 $b_k \in \{0, 1\}$，其中 $b_1$ 为 LSB、$b_n$ 为 MSB）：

- 若 $b_k = 0$：$S_3$ 闭合再断开，使 $C_1$ 放电至 $V_k = 0$（$S_2$ 保持断开，不发生 $10\%$ 损失）。
- 若 $b_k = 1$：$S_2$ 闭合将 $C_1$ 充至 $V_{REF}$ 后断开，使 $C_1$ 上剩余 $V_k = 0.9V_{REF}$（理想值为 $V_{REF}$）。

随后闭合 $S_1$ 将 $C_1$ 与 $C_2$ 并联。在 $C_1 = C_2$ 下，由电荷守恒得

$$
C_1 V_k + C_2 v_{k-1} = (C_1 + C_2)v_k \quad\Longrightarrow\quad v_k = \frac{V_k + v_{k-1}}{2}.
$$

从 $v_0 = 0$ 出发展开 $n$ 步递推，得到二进制加权输出：

$$
v_n = \sum_{k=1}^{n} \frac{V_k}{2^{n-k+1}} = \frac{V_n}{2} + \frac{V_{n-1}}{4} + \cdots + \frac{V_1}{2^n}.
$$

### 第 2 步 — 一般误差表达式与最坏情况码字

由于 $V_k = 0.9\,b_k V_{REF}$ 对 $b_k = 1$ 和 $b_k = 0$ 均成立，实际输出等于理想输出的 $0.9$ 倍：

$$
v_{n,\mathrm{ideal}} = V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}, \qquad v_n = 0.9\,v_{n,\mathrm{ideal}}.
$$

因此输出误差是一个纯粹的 $-10\%$ 增益误差：

$$
\Delta v_n = v_n - v_{n,\mathrm{ideal}} = -0.1\,v_{n,\mathrm{ideal}} = -0.1\,V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}.
$$

每一个为 1 的位都会给误差幅值 $|\Delta v_n|$ 带来严格为正的二进制加权项 $0.1\,V_{REF}2^{-(n-k+1)}$，而为 0 的位贡献为零。因此，当所有位均为 1（$b_1 = \cdots = b_n = 1$）时，$|\Delta v_n|$ 达到严格最大值。利用等比级数 $\sum_{k=1}^{n} 2^{-(n-k+1)} = 1 - 2^{-n}$，并代入 $V_{REF} = 1\ \mathrm V$，得

$$
v_{n,\mathrm{ideal}} = (1 - 2^{-n})\ \mathrm V, \qquad v_n = 0.9(1 - 2^{-n})\ \mathrm V, \qquad |\Delta v_n| = 0.1(1 - 2^{-n})\ \mathrm V.
$$

### 第 3 步 — 与 ½ LSB 比较

对于 $n$ 位转换器，$1\ \mathrm{LSB} = V_{REF}/2^n$，容差为 $\tfrac12\,\mathrm{LSB} = V_{REF}/2^{n+1}$。要求 $|\Delta v_n| \le \tfrac12\,\mathrm{LSB}$，得

$$
0.1\,V_{REF}(1 - 2^{-n}) \le \frac{V_{REF}}{2^{n+1}} \quad\Longleftrightarrow\quad 2^n - 1 \le 5 \quad\Longleftrightarrow\quad 2^n \le 6 \quad\Longleftrightarrow\quad n \le \log_2 6 \approx 2.585.
$$

（可见 $V_{REF}$ 在不等式两边消去，因此无误差可转换的最大位数与 $V_{REF} > 0$ 的取值无关；而 $V_{REF} = 1\ \mathrm V$ 确定了下表中的绝对电压值。）取 $V_{REF} = 1\ \mathrm V$ 逐位检验：

| $n$ | $v_{n,\mathrm{ideal}}$（V） | $v_n$（V） | $|\Delta v_n|$（V） | ½ LSB（V） | 是否满足 |
|---|---|---|---|---|---|
| 1 | 0.500 | 0.450 | 0.050 | 0.250 | 是 |
| 2 | 0.750 | 0.675 | 0.075 | 0.125 | 是 |
| 3 | 0.875 | 0.7875 | 0.0875 | 0.0625 | 否 |

该 DAC 能正确转换 **2 位**；在最坏情况（全 1）下，转换第三位时误差超过 $\pm\frac12$ LSB。
