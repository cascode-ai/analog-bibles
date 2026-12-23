电荷定标 MSB 加电压定标 LSB，$N = 9$；例如 $M = 7$（电荷）、$K = 2$（电压），此时 $\mathrm{INL} = 0.276\ \mathrm{LSB} \approx 0.28\ \mathrm{LSB}$，$\mathrm{DNL} = 0.521\ \mathrm{LSB} \approx 0.52\ \mathrm{LSB}$。任何满足 $1 \le K \le 7$、$M = 9 - K$（即 $2 \le M \le 8$）的组合划分也都同时满足指标；电压 MSB / 电荷 LSB 的组合最多只能达到 $N = 7$。

推导：
- 电荷 MSB / 电压 LSB：$\mathrm{DNL} = 0.01 + (2^N - 1)(0.001) \le 1 \implies 2^N \le 991 \implies N \le 9$（$N = 9$：$0.521$ LSB；$N = 10$：$1.033$ LSB，不满足）。在 $N = 9$ 时，$\mathrm{INL} = 2^{K-1}(0.01) + 2^{8}(0.001) = 0.256 + 0.01\cdot 2^{K-1} \le 1 \implies 2^{K-1} \le 74.4 \implies K \le 7$（$K = 7$：$0.896$ LSB；$K = 8$：$1.536$ LSB，不满足）。结合 $M \ge 1$、$K \ge 1$，可得 $1 \le K \le 7$ 且 $2 \le M \le 8$。取 $M = 7$、$K = 2$：$\mathrm{INL} = 0.02 + 0.256 = 0.276$ LSB，$\mathrm{DNL} = 0.521$ LSB（4 个电阻，电容值分散度为 $2^6 = 64$）。
- 电压 MSB / 电荷 LSB：$\mathrm{INL} = 2^{N-1}(0.01) + 2^{K-1}(0.001) > 2^{N-1}(0.01) \implies 2^{N-1} < 100 \implies N \le 7$（$N = 8$ 时仅电阻项就达 $1.28$ LSB，总 $\mathrm{INL} \ge 1.281$ LSB；$N = 7$ 时对 $K \le 6$ 有 $\mathrm{INL} = 0.64 + 2^{K-1}(0.001) \le 0.672$ LSB）；$\mathrm{DNL} = 2^K(0.011) - 0.001 \le 1 \implies 2^K \le 91 \implies K \le 6$（$K = 6$：$0.703$ LSB）。因此最多 7 位，任取 $1 \le M \le 6$ 且 $K = 7 - M$ 均满足要求。
- 因此电荷 MSB / 电压 LSB 的 DAC 是更好的选择：9 位。

## 评分说明

+2：选出电荷 MSB / 电压 LSB 类型、$N = 9$，给出有效划分（$1 \le K \le 7$、$M = 9 - K$，即 $2 \le M \le 8$，例如 $M = 7$、$K = 2$），并验证电压 MSB / 电荷 LSB 方案最多只能达到 7 位（$N \le 7$）。+1：DAC 类型和 $N = 9$ 正确，但未论证 $M$、$K$ 划分的有效性，或缺少与另一种类型的对比验证。0：DAC 类型正确，其余推理基本合理，但因边界放缩或计算疏忽导致 $N$ 偏差 1 位（例如因较松的界得出 $N = 8$）。−2（作为事实断言）：误选电压 MSB / 电荷 LSB 为最佳方案，给出 $N \ge 10$，或将违反 INL 上限的划分（例如 $M = 1$、$K = 8$）当作有效解。
