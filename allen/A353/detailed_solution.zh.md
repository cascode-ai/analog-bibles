# 详细步骤 - A353

M1 和 M2 栅极相连、源极均接地，因此具有相同的栅源电压，并由承载 $i_1$ 的二极管连接管 M1 决定。M2 饱和时，电流镜镜像比等于宽长比之比，由此确定 $W_2/L_2$。M2 处于有源区（线性区）时，其漏极电流还与 $V_{DS2}$ 有关；令其等于 $i_1$，得到关于 $V_{DS2}$ 的二次方程。

### 第 1 步 — 由 M1 决定的过驱动电压

M1 为二极管连接的增强型 NMOS（$V_{TN} = 0.7\ \mathrm{V} > 0$）且承载电流 $i_1 = 10\ \mu\mathrm{A} > 0$，因此满足 $V_{DS1} = V_{GS1} > V_{GS1} - V_{TN}$，处于饱和区。忽略沟道长度调制，

$$
i_1 = \frac{K'_N}{2}\frac{W_1}{L_1}(V_{GS} - V_{TN})^2,
$$

由此解得过驱动电压为

$$
V_{GS}-V_{TN}=\sqrt{\frac{2i_1}{K'_N(W_1/L_1)}}=\sqrt{\frac{2(10\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(10)}}=\sqrt{\frac{1}{55}}\ \mathrm{V}\approx 0.13484\ \mathrm{V}\approx 0.135\ \mathrm{V}
$$

（对应 $V_{GS} = V_{TN} + 0.13484\ \mathrm{V} \approx 0.835\ \mathrm{V}$）。由于 M1 和 M2 共栅且源极接地，M2 具有相同的 $V_{GS}$，从而具有相同的过驱动电压 $V_{GS} - V_{TN}$。

### 第 2 步 — 提升输出所需的 M2 尺寸

当 M2 被驱动进入饱和区（$V_{DS2} \ge V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$），在过驱动电压相同且忽略沟道长度调制时，漏极电流与 $W/L$ 成正比：

$$
\frac{i_{2,\mathrm{sat}}}{i_1}=\frac{W_2/L_2}{W_1/L_1}\quad\Rightarrow\quad\frac{W_2}{L_2}=10\times\frac{100\ \mu\mathrm{A}}{10\ \mu\mathrm{A}}=100 .
$$

### 第 3 步 — 有源区（线性区）中 $i_2 = 10\ \mu\mathrm{A}$ 时的 $V_{DS2}$

在有源区（线性区，$V_{DS2} < V_{GS} - V_{TN}$）中，M2 满足

$$
i_2 = K'_N\frac{W_2}{L_2}\left[(V_{GS}-V_{TN})V_{DS2}-\frac{V_{DS2}^2}{2}\right].
$$

代入 $i_2 = 10\ \mu\mathrm{A}$、$K'_N = 110\ \mu\mathrm{A/V^2}$、$W_2/L_2 = 100$ 及 $V_{GS} - V_{TN} = 0.13484\ \mathrm{V}$，得

$$
10\ \mu\mathrm{A}=(110\ \mu\mathrm{A/V^2})(100)\left[(0.13484\ \mathrm{V})V_{DS2}-\frac{V_{DS2}^2}{2}\right].
$$

两边同除以 $K'_N(W_2/L_2) = 1.1\times 10^{-2}\ \mathrm{A/V^2}$ 并整理（其中 $\dfrac{2i_2}{K'_N(W_2/L_2)} = \dfrac{2(10\ \mu\mathrm{A})}{1.1\times 10^{-2}\ \mathrm{A/V^2}} = 1.8182\times 10^{-3}\ \mathrm{V^2}$）：

$$
V_{DS2}^2-0.26968\,V_{DS2}+1.8182\times10^{-3}=0\quad(V_{DS2}\ \text{单位为 V}).
$$

解该二次方程并选取满足线性区条件 $V_{DS2} < V_{GS} - V_{TN}$ 的根：

$$
V_{DS2}=0.13484-\sqrt{0.13484^2-1.8182\times10^{-3}}=0.13484-0.12792=6.92\ \mathrm{mV}\approx 6.9\ \mathrm{mV}.
$$

作为代数校核，将线性区方程除以 $i_{2,\mathrm{sat}} = \frac{1}{2}K'_N(W_2/L_2)(V_{GS}-V_{TN})^2$ 可得 $i_2/i_{2,\mathrm{sat}} = 1 - \bigl[1 - V_{DS2}/(V_{GS}-V_{TN})\bigr]^2 = 0.1$，从而 $V_{DS2} = (V_{GS}-V_{TN})(1-\sqrt{0.9}) = 6.92\ \mathrm{mV}$。另一个根 $0.13484 + 0.12792 = 0.263\ \mathrm{V}$ 超过 $V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$，不在有源区（线性区），舍去。

### 第 4 步 — 结果解释与合理性检验

当 $V_{DS2} \approx 6.9\ \mathrm{mV} \ll 2(V_{GS}-V_{TN}) \approx 0.270\ \mathrm{V}$ 时，M2 近似等效为一个很小的线性导通电阻 $r_{on} \approx [K'_N(W_2/L_2)(V_{GS}-V_{TN})]^{-1} \approx 674\ \Omega$（据此估算 $V_{DS2} \approx i_2 r_{on} = 6.74\ \mathrm{mV}$，与精确二次方程解偏差仅 2.6%），电流镜输出 $i_2 = i_1 = 10\ \mu\mathrm{A}$。当负载使 $V_{DS2}$ 升到 $V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$ 以上时，M2 进入饱和区，输出电流跃升至 $100\ \mu\mathrm{A}$，实现 10 倍电流提升。

| 物理量 | 数值 |
|---|---|
| $W_2/L_2$ | 100 |
| $i_2=10\ \mu\mathrm{A}$ 时的 $V_{DS2}$ | 6.92 mV（$\approx 6.9$ mV） |
