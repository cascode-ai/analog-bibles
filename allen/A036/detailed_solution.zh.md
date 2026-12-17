# 详细步骤 - A036

在图 P2.4-5 中，$R_1$（接于输入端 $v_{in}$ 与输出节点 $v_{out}$ 之间）和 $R_2$（接于 $v_{out}$ 与公共参考地之间）构成空载分压器。与轻掺杂 n 阱电阻（习题 2.4-5 中典型电压系数为 $20{,}000\ \mathrm{ppm/V}$）相比，重掺杂 $\mathrm{n}^+$ 扩散电阻的电压系数小 $100$ 倍（$200\ \mathrm{ppm/V}$）。建立自洽分压方程求解 $v_{out}$，并回代校核。

### 第 1 步 — 分压方程与随电压变化的 $R_1$

输出端空载时，分压关系为

$$
v_{out} = v_{in}\frac{R_2}{R_1 + R_2}
\quad\Longleftrightarrow\quad
v_{out}(R_1 + R_2) = v_{in}R_2 .
$$

换算电压系数（$1\ \mathrm{ppm} = 10^{-6}$）：

$$
K = 200\ \mathrm{ppm/V} = 200 \times 10^{-6}\ \mathrm{V^{-1}} = 2\times10^{-4}\ \mathrm{V^{-1}}.
$$

代入题给电阻模型：

$$
R_1 = R_{nom}\left[1 + K\left(\frac{v_{in} + v_{out}}{2}\right)\right]
= R_{nom}\left[1 + (10^{-4}\ \mathrm{V^{-1}})(v_{in} + v_{out})\right].
$$

### 第 2 步 — 关于 $v_{out}$ 的自洽二次方程

利用 $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$，将 $v_{out}(R_1 + R_2) = v_{in}R_2$ 两边同除以 $R_{nom}$ 得

$$
\frac{K}{2}\,v_{out}^2 + \left(2 + \frac{K}{2}v_{in}\right)v_{out} - v_{in} = 0 .
$$

代入 $v_{in} = 2.5\ \mathrm{V}$ 与 $K/2 = 10^{-4}\ \mathrm{V^{-1}}$（$v_{out}$ 以 $\mathrm{V}$ 为单位）：

$$
10^{-4}\,v_{out}^2 + 2.00025\,v_{out} - 2.5 = 0 .
$$

取物理正根（$0 < v_{out} < v_{in}$），并对求根公式分子有理化以避免相近数相减引起有效数字损失：

$$
v_{out} = \frac{-2.00025 + \sqrt{2.00025^2 + 4(10^{-4})(2.5)}}{2(10^{-4})}
= \frac{2(2.5)}{2.00025 + \sqrt{4.0020000625}}
= \frac{5}{4.000750}
= 1.249766\ \mathrm{V} \approx 1.2498\ \mathrm{V}.
$$

等价地，由于非线性修正极微弱，从理想初值 $v_{out}^{(0)} = 1.25\ \mathrm{V}$ 出发做一次不动点迭代即可直接得到 $v_{out}^{(1)} = 2.5 / [2 + 10^{-4}(2.5 + 1.25)] = 2.5 / 2.000375 = 1.249766\ \mathrm{V}$。

### 第 3 步 — 回代校核与对比

将 $v_{out} = 1.24977\ \mathrm{V}$ 回代得

$$
R_1 = 10\ \mathrm{k\Omega}\left[1 + 10^{-4}(2.5 + 1.24977)\right] = 10.00375\ \mathrm{k\Omega} \approx 10.004\ \mathrm{k\Omega},
\qquad
v_{out} = \frac{(2.5\ \mathrm{V})(10\ \mathrm{k\Omega})}{20.00375\ \mathrm{k\Omega}} = 1.24977\ \mathrm{V}.
$$

输出仅比理想值 $1.25\ \mathrm{V}$ 低 $0.234\ \mathrm{mV}$（相对误差 $0.019\%$），约为同一分压器中 $20{,}000\ \mathrm{ppm/V}$ n 阱电阻所产生 $22.9\ \mathrm{mV}$ 偏差的百分之一。重掺杂扩散区或多晶硅电阻的耗尽层调制效应极小，因此在对线性度有要求的模拟电路中远优于轻掺杂阱电阻。
