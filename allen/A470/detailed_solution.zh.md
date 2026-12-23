# 详细步骤 - A470

当 $R_{10}=R$ 时，高 4 位是准确的，$R_9$ 只缩放低 4 位。先由三个理想反相运放级推导输出电压，再将 INL 写成 $R_9$ 和低 4 位数值的函数（以 LSB 表示），找出最坏码字，最后由 $\pm 0.5\,\mathrm{LSB}$ 条件解出 $R_9$ 的范围。

### 第 1 步 — 任意 $R_9$ 下的输出

三个理想运放的同相端均接地，并各通过反馈电阻 $R$ 构成负反馈，因此三个反相输入端均为虚地。对三个求和节点应用 KCL：

对左上反相求和器（开关 $b_4\text{–}b_7$ 分别串联 $R_5\text{–}R_8 = 2R, 4R, 8R, 16R$），有

$$
V_A = -R\,V_{REF}\left(\frac{b_4}{2R}+\frac{b_5}{4R}+\frac{b_6}{8R}+\frac{b_7}{16R}\right)
= -V_{REF}\left(\frac{b_4}{2}+\frac{b_5}{4}+\frac{b_6}{8}+\frac{b_7}{16}\right).
$$

对下方反相放大器（输入电阻 $R_{10}$ 接 $V_{REF}$），有

$$
V_B = -\frac{R}{R_{10}}V_{REF}.
$$

对右侧输出反相求和器（将经 $R_9$ 的 $V_A$ 与经开关 $b_0\text{–}b_3$ 及 $R_1\text{–}R_4 = 2R, 4R, 8R, 16R$ 的 $V_B$ 相加），有

$$
\begin{aligned}
v_{out} &= -R\left[\frac{V_A}{R_9}+V_B\left(\frac{b_0}{2R}+\frac{b_1}{4R}+\frac{b_2}{8R}+\frac{b_3}{16R}\right)\right] \\
&= \frac{R}{R_{10}}V_{REF}\left(\frac{b_0}{2}+\frac{b_1}{4}+\frac{b_2}{8}+\frac{b_3}{16}\right)+\frac{R}{R_9}V_{REF}\left(\frac{b_4}{2}+\frac{b_5}{4}+\frac{b_6}{8}+\frac{b_7}{16}\right).
\end{aligned}
$$

设高 4 位和低 4 位对应的整数分别为 $m = 8b_0 + 4b_1 + 2b_2 + b_3$ 和 $n = 8b_4 + 4b_5 + 2b_6 + b_7$（取值均为 $0\text{–}15$）。代入 $R_{10}=R$，得

$$
v_{out}=V_{REF}\left[\frac{m}{16}+\frac{R}{R_9}\cdot\frac{n}{16}\right],\qquad
v_{out,ideal}=V_{REF}\left[\frac{m}{16}+\frac{n}{256}\right].
$$

### 第 2 步 — 以 LSB 表示的 INL

由 $1\,\mathrm{LSB}=V_{REF}/256$，每个实际输出相对于其理想值的偏差为

$$
\mathrm{INL}=\frac{v_{out}-v_{out,ideal}}{V_{REF}/256}=16n\frac{R}{R_9}-n=n\left(\frac{16R}{R_9}-1\right)\,\mathrm{LSB}.
$$

该 INL 与高 4 位 $m$ 无关，幅值随 $n$ 线性增大，因此最坏情况出现在 $n=15$（低 4 位全为 1，即所有形如 $b_0b_1b_2b_3\,1111$ 的 16 个码字）。

### 第 3 步 — $R_9$ 的范围

在 $n=15$ 处要求 $|\mathrm{INL}| \le 0.5\,\mathrm{LSB}$（且 $R_9 > 0$，$R > 0$）：

$$
15\left|\frac{16R}{R_9}-1\right|\le 0.5
\;\Longrightarrow\;
\frac{29}{30}\le\frac{16R}{R_9}\le\frac{31}{30}
\;\Longrightarrow\;
\frac{480}{31}R\le R_9\le\frac{480}{29}R.
$$

化为小数有 $\frac{480}{31}R \approx 15.484R$、$\frac{480}{29}R \approx 16.552R$，保留两位小数为

$$
15.48R \le R_9 \le 16.55R
$$

相对于标称值 $R_9 = 16R$，允许偏差为非对称的 $-3.23\%/+3.45\%$（约 $-3.2\%/+3.4\%$），这是由 $1/R_9$ 的倒数关系所致。代入精确端点验算可知：当 $n=15$ 时，$R_9 = \frac{480}{31}R$ 对应 $\mathrm{INL} = +0.5\,\mathrm{LSB}$，$R_9 = \frac{480}{29}R$ 对应 $\mathrm{INL} = -0.5\,\mathrm{LSB}$。
