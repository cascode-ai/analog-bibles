# 详细步骤 - A454

当相对电容匹配精度固定（与电容面积无关）时，每个二进制加权电容引入的绝对电荷误差随其电容值成比例增大。将最坏情况 DNL 和 INL 表达为以 LSB 为单位的 $N$ 的函数，即可求得两者均满足 $\pm 0.5\ \mathrm{LSB}$ 时的最大整数 $N$。

### 第 1 步 — 电荷转移关系与误差模型

转换开始时，所有电容均被放电（运放反相输入端初始电荷为零）。转换阶段复位开关断开，位 $b_i \in \{0,1\}$（$i = 0, 1, \dots, N-1$，其中 $b_0$ 为 MSB、$b_{N-1}$ 为 LSB）将标称值为 $2^{N-1-i}C$ 的电容 $C_i$ 左极板切换至 $b_i V_{REF}$，理想运放维持其反相输入端处于虚地（$0\ \mathrm{V}$）。由求和节点处的电荷守恒得

$$
\sum_{i=0}^{N-1} C_i\left(0 - b_i V_{REF}\right) + C_X\left(0 - v_{OUT}\right) = 0 \implies v_{OUT} = -\frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i.
$$

代入标称电容 $C_i = 2^{N-1-i}C$ 与 $C_X = 2^N C$，数字输入码 $D = \sum_{i=0}^{N-1} b_i 2^{N-1-i} \in \{0, 1, \dots, 2^N - 1\}$ 对应的理想输出幅值为

$$
|v_{OUT,\text{ideal}}(D)| = \frac{D}{2^N} V_{REF}, \qquad 1\ \mathrm{LSB} = \frac{V_{REF}}{2^N}.
$$

由于电容匹配精度为 $0.2\%$ 且与电容大小无关，设每个开关电容与 $C_X$ 的比值相对标称值最多偏离 $\varepsilon = \Delta C/C = 0.002$：

$$
\frac{C_i}{C_X} = \frac{2^{N-1-i}}{2^N}\left(1 + \delta_i\right), \qquad |\delta_i| \le \varepsilon = 0.002.
$$

将实际输出幅值归一化为理想 LSB 数 $y(D) = |v_{OUT}(D)|/\mathrm{LSB}$，得到

$$
y(D) = \sum_{i=0}^{N-1} b_i 2^{N-1-i}\left(1 + \delta_i\right) = D + \sum_{i=0}^{N-1} b_i 2^{N-1-i}\delta_i.
$$

因此，标称值为 $2^k C$（$k = N - 1 - i$）的电容引入的输出误差为 $2^k \delta_i\ \mathrm{LSB}$，幅值上限为 $2^k \varepsilon\ \mathrm{LSB}$。

### 第 2 步 — 最坏情况 DNL

考虑任意相邻码跳变 $(D - 1) \to D$：设低 $m$ 位（$0 \le m \le N - 1$）由 $1 \to 0$ 翻转，权重为 $2^m$ 的位由 $0 \to 1$ 翻转。该跳变的台阶（以 LSB 计）为

$$
y(D) - y(D-1) = 1 + 2^m \delta_{N-1-m} - \sum_{j=0}^{m-1} 2^j \delta_{N-1-j},
$$

当接通电容与断开电容的误差方向相反时，台阶偏离 $1\ \mathrm{LSB}$ 的最大幅值为

$$
|\mathrm{DNL}(D)|_{\max} = \left[2^m + \left(2^m - 1\right)\right]\varepsilon = \left(2^{m+1} - 1\right)\varepsilon\ \mathrm{LSB}.
$$

该式在 $m = N - 1$ 时取得最大值，即 MSB（主进位）跳变 $0111\ldots1 \to 1000\ldots0$ 处：MSB 电容（$2^{N-1}C$）接通，其余全部较小电容（合计 $(2^{N-1} - 1)C$）断开，此时

$$
|\mathrm{DNL}|_{\max} = \left[2^{N-1} + \left(2^{N-1} - 1\right)\right]\varepsilon = \left(2^N - 1\right)\varepsilon\ \mathrm{LSB}.
$$

（即使将 DNL 归一化到实际端点平均 LSB，即 $y(2^N-1)/(2^N-1) = 1 \pm \varepsilon/(2^N-1)$，在 $N \ge 7$ 时该数值的变化也不超过 $2 \times 10^{-5}\ \mathrm{LSB}$，不影响界限结论。）

### 第 3 步 — 最坏情况 INL

可按两种常见 INL 定义分别检验：

1. **理想直线（未校正）INL**（直接与理想输出 $D\ \mathrm{LSB}$ 比较，不扣除增益误差）：满量程 $D = 2^N - 1$ 时全部 $N$ 个开关电容均接至 $V_{REF}$。由于各电容都以 $C_X$ 为参照，若所有开关电容相对 $C_X$ 都偏大（或都偏小）$\varepsilon$，其误差直接叠加：

   $$
   |\mathrm{INL}_{\text{ideal}}|_{\max} = \left(2^{N-1} + 2^{N-2} + \cdots + 1\right)\varepsilon = \left(2^N - 1\right)\varepsilon\ \mathrm{LSB},
   $$

   给出与最坏情况 DNL 相同的限制。

2. **端点拟合 INL**（扣除增益误差）：若所有开关电容相对 $C_X$ 同偏 $+\varepsilon$，则 $y(D) = (1 + \varepsilon)D$，属于纯增益误差，端点拟合 INL 为零。此时最坏情况出现在中点码（$D = 2^{N-1}$ 或 $D = 2^{N-1} - 1$），当 MSB 电容偏 $+\varepsilon$ 而其余低位电容偏 $-\varepsilon$（或反向）时：

   $$
   |\mathrm{INL}_{\text{end}}|_{\max} = \frac{2^N\left(2^{N-1} - 1\right)}{2^N - 1}\,\varepsilon \approx 2^{N-1}\varepsilon\ \mathrm{LSB}.
   $$

   按端点拟合 INL 单独看，$N = 8$ 尚满足要求（$0.255\ \mathrm{LSB} \le 0.5\ \mathrm{LSB}$），但 MSB 跳变处的 DNL 无法通过增益校准消除，仍要求 $(2^N - 1)\varepsilon \le 0.5$。

### 第 4 步 — 最大 $N$

要求 $|\mathrm{DNL}|_{\max} \le 0.5\ \mathrm{LSB}$ 且 $|\mathrm{INL}|_{\max} \le 0.5\ \mathrm{LSB}$，代入 $\varepsilon = 0.002$ 得

$$
\left(2^N - 1\right)\times 0.002 \le 0.5 \implies 2^N - 1 \le 250 \implies 2^N \le 251.
$$

| $N$ | $|\mathrm{DNL}|_{\max} = |\mathrm{INL}_{\text{ideal}}|_{\max} = (2^N - 1)\varepsilon$ | $|\mathrm{INL}_{\text{end}}|_{\max}$ | 是否满足 $\pm 0.5\ \mathrm{LSB}$？ |
|---|---|---|---|
| $7$ | $127 \times 0.002 = 0.254\ \mathrm{LSB}$ | $0.127\ \mathrm{LSB}$ | 是 |
| $8$ | $255 \times 0.002 = 0.51\ \mathrm{LSB}$ | $0.255\ \mathrm{LSB}$ | 否（DNL $> 0.5\ \mathrm{LSB}$） |

$N = 8$ 以微小差距不满足要求（$0.51\ \mathrm{LSB} > 0.5\ \mathrm{LSB}$），因此在两种 INL 定义下，理想工作的最大分辨率均为 **$N = 7$**。若仅用单个 MSB 电容的 INL 估计 $2^{N-1}\varepsilon \le 0.5$（$N = 8$ 时为 $0.256\ \mathrm{LSB}$），或仅要求单调性 $|\mathrm{DNL}|_{\max} \le 1\ \mathrm{LSB}$（$N = 8$ 时 $0.51\ \mathrm{LSB} \le 1\ \mathrm{LSB}$），都会忽略 MSB 跳变处 $\pm 0.5\ \mathrm{LSB}$ 的 DNL 限制。
