# 详细步骤 - A527

即使共模项把输出往错误方向推，比较器也必须在输入离阈值仅半个 LSB 时完全摆动。按题给不对称传输模型分别评估两个判决方向，将起主导作用的最坏情况要求折算到输入端，再求出半个 LSB 仍能覆盖它的最大 $N$。

### 第 1 步 — 正确判决的条件

取 $V_{OS}=0$、$A_{cm}=1\ \mathrm{V/V}$，比较器的传输模型为

$$
v_o=1000\,v_{id}+A_{cm}v_{cm},\qquad 0\le v_o\le5\ \mathrm{V} .
$$

由于模拟输入范围为 $1\ \mathrm{V}$ 到 $4\ \mathrm{V}$（$v_{cm}$ 位于 $1\ \mathrm{V}$ 到 $4\ \mathrm{V}$ 内），共模项的最大幅值为

$$
|A_{cm}v_{cm}|_{\max}=(1\ \mathrm{V/V})(4\ \mathrm{V})=4\ \mathrm{V}.
$$

对比阈值高 $0.5\ \text{LSB}$ 的输入（$v_{id}=+0.5\ \text{LSB}$），即使最坏情况的共模项与判决方向相反（$-4\ \mathrm{V}$），输出仍必须达到 $+5\ \mathrm{V}$：

$$
1000\,(0.5\ \text{LSB})-4\ \mathrm{V}\ge5\ \mathrm{V}.
$$

对比阈值低 $0.5\ \text{LSB}$ 的输入（$v_{id}=-0.5\ \text{LSB}$），当共模项与判决方向相反（$+4\ \mathrm{V}$）时，按题设不对称传输模型，只要未限幅输出 $\le 0\ \mathrm{V}$ 输出即到达 0 V 电源轨：

$$
1000\,(-0.5\ \text{LSB})+4\ \mathrm{V}\le0\ \mathrm{V}.
$$

### 第 2 步 — 折算到输入端的预算

将 $+5\ \mathrm{V}$ 判决条件两边除以差模增益 $A_{vd}=1000$：

$$
0.5\ \text{LSB}\ge\frac{5\ \mathrm{V}}{1000}+\frac{4\ \mathrm{V}}{1000}=5\ \mathrm{mV}+4\ \mathrm{mV}=9\ \mathrm{mV}
\;\Longrightarrow\;
1\ \text{LSB}\ge18\ \mathrm{mV}.
$$

第一项（$5\ \mathrm{mV}$）是达到 5 V 满摆幅所需的差模过驱动，第二项（$4\ \mathrm{mV}$）是折算到输入端的最坏情况共模误差。

将 $0\ \mathrm{V}$ 判决条件两边除以 $1000$，仅得

$$
0.5\ \text{LSB}\ge\frac{4\ \mathrm{V}}{1000}=4\ \mathrm{mV}
\;\Longrightarrow\;
1\ \text{LSB}\ge8\ \mathrm{mV},
$$

这是更松的界限（因为在无共模项时 $v_{id}=0$ 本身就对应 $v_o=0\ \mathrm{V}$）。因此，最坏情况由驱动至 $+5\ \mathrm{V}$ 的方向主导，即 $1\ \text{LSB}\ge18\ \mathrm{mV}$。

### 第 3 步 — 位数

由 $V_{REF}=4\ \mathrm{V}-1\ \mathrm{V}=3\ \mathrm{V}$ 且 $1\ \text{LSB}=V_{REF}/2^N$，得

$$
\frac{3\ \mathrm{V}}{2^N}\ge18\ \mathrm{mV}
\;\Longrightarrow\;
2^N\le\frac{3\ \mathrm{V}}{18\ \mathrm{mV}}=\frac{500}{3}\approx166.7
\;\Longrightarrow\;
N=7 .
$$

代入边界位数校核：

- $N=7$ 位时，$1\ \text{LSB}=3\ \mathrm{V}/128=23.4375\ \mathrm{mV}\approx23.4\ \mathrm{mV}$（$0.5\ \text{LSB}\approx11.72\ \mathrm{mV}\ge9\ \mathrm{mV}$）。最坏情况下，$1000\,(+0.5\ \text{LSB})-4\ \mathrm{V}\approx+7.72\ \mathrm{V}$（限幅至 $+5\ \mathrm{V}$），$1000\,(-0.5\ \text{LSB})+4\ \mathrm{V}\approx-7.72\ \mathrm{V}$（限幅至 $0\ \mathrm{V}$），两个电源轨均可达到。
- $N=8$ 位时，$1\ \text{LSB}=3\ \mathrm{V}/256=11.71875\ \mathrm{mV}\approx11.7\ \mathrm{mV}$（$0.5\ \text{LSB}\approx5.86\ \mathrm{mV}<9\ \mathrm{mV}$）。最坏情况下，$1000\,(+0.5\ \text{LSB})-4\ \mathrm{V}\approx+1.86\ \mathrm{V}<5\ \mathrm{V}$，无法将比较器输出驱动到 $+5\ \mathrm{V}$。
