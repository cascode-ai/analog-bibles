# 详细步骤 - A035

在图 P2.4-5 中，$R_1$（接于输入端 $v_{in}$ 与输出节点 $v_{out}$ 之间）与 $R_2$（接于 $v_{out}$ 与公共参考地之间）构成空载电阻分压器。由于 n 阱电阻 $R_1$ 随其两端平均电压线性增大，所求量 $v_{out}$ 本身出现在 $R_1$ 的表达式中，使分压关系转化为关于 $v_{out}$ 的一元二次方程。

### 第 1 步 — 分压方程与随电压变化的电阻

输出端开路（空载）时，由节点 $v_{out}$ 的基尔霍夫电流定律得分压关系：

$$
v_{out} = v_{in}\frac{R_2}{R_1 + R_2}
\quad\Longleftrightarrow\quad
v_{out}(R_1 + R_2) = v_{in}R_2 .
$$

将电压系数由 $\mathrm{ppm/V}$ 换算为 $\mathrm{V^{-1}}$（$1\ \mathrm{ppm} = 10^{-6}$）：

$$
K = 20\mathrm{K\ ppm/V} = 20{,}000 \times 10^{-6}\ \mathrm{V^{-1}} = 0.02\ \mathrm{V^{-1}}.
$$

代入题干明确给出的 $R_1$ 表达式：

$$
R_1 = R_{nom}\left[1 + K\left(\frac{v_{in} + v_{out}}{2}\right)\right]
= R_{nom}\left[1 + (0.01\ \mathrm{V^{-1}})(v_{in} + v_{out})\right].
$$

### 第 2 步 — 关于 $v_{out}$ 的自洽二次方程

将 $R_1$ 代入 $v_{out}(R_1 + R_2) = v_{in}R_2$，并利用 $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$ 在方程两边同除以 $R_{nom}$：

$$
v_{out}\left[2 + \frac{K}{2}(v_{in} + v_{out})\right] = v_{in}
\quad\Longrightarrow\quad
\frac{K}{2}\,v_{out}^2 + \left(2 + \frac{K}{2}v_{in}\right)v_{out} - v_{in} = 0 .
$$

代入 $v_{in} = 2.5\ \mathrm{V}$ 与 $K/2 = 0.01\ \mathrm{V^{-1}}$（$v_{out}$ 以 $\mathrm{V}$ 为单位）：

$$
0.01\,v_{out}^2 + 2.025\,v_{out} - 2.5 = 0 .
$$

由求根公式求解，并取物理上有意义的正根（$0 < v_{out} < v_{in}$；另一负根 $v_{out} \approx -203.7\ \mathrm{V}$ 超出 n 阱反偏线性模型成立的物理范围，予以舍去）：

$$
v_{out} = \frac{-2.025 + \sqrt{2.025^2 - 4(0.01)(-2.5)}}{2(0.01)}
= \frac{-2.025 + \sqrt{4.200625}}{0.02}
= \frac{-2.025 + 2.049543}{0.02}
\approx 1.2271\ \mathrm{V}.
$$

### 第 3 步 — 回代校核与物理解释

将 $v_{out} = 1.2271\ \mathrm{V}$ 回代，此时 $R_1$ 的平均端电压为 $(2.5 + 1.2271)/2 \approx 1.8636\ \mathrm{V}$，故

$$
R_1 = 10\ \mathrm{k\Omega}\left[1 + 0.01(2.5 + 1.2271)\right] = 10.3727\ \mathrm{k\Omega} \approx 10.373\ \mathrm{k\Omega},
$$

$$
v_{out} = \frac{(2.5\ \mathrm{V})(10\ \mathrm{k\Omega})}{10.3727\ \mathrm{k\Omega} + 10\ \mathrm{k\Omega}} = 1.2271\ \mathrm{V}.
$$

与理想 $10\ \mathrm{k\Omega}/10\ \mathrm{k\Omega}$ 分压器的 $1.25\ \mathrm{V}$ 相比，约 $1.86\ \mathrm{V}$ 的平均偏压使 n 阱结耗尽层展宽、$R_1$ 增大了 $3.73\%$，从而将输出电压拉低 $22.9\ \mathrm{mV}$。由于修正项 $Kv_{in} \ll 1$，从初值 $v_{out}^{(0)} = 1.25\ \mathrm{V}$ 出发仅做一次不动点迭代即可得到 $v_{out}^{(1)} = 1.2270\ \mathrm{V}$。
