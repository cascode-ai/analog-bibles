$INL = INL(R) + INL(C) = \left(2^{M-1}\frac{\Delta R}{R} + 2^{N-1}\frac{\Delta C}{C}\right)$ LSB
$DNL = DNL(R) + DNL(C) = \left(\frac{\Delta R}{R} + (2^{N} - 1)\frac{\Delta C}{C}\right) \approx \frac{\Delta R}{R} + 2^N\frac{\Delta C}{C}$ LSB

推导：
- 电容阵列，位 $0 \ldots K-1$：最大权重因子 $2^{N-1}$ → $INL(C) = 2^{N-1}\Delta C/C$。最坏台阶出现在 MSB 跳变处（最大电容偏大、其余均偏小）：$(2^N - 1)\Delta C/C$（若只计最大电容，则为 $2^{N-1}\Delta C/C$）。
- 电阻串，位 $K \ldots N-1$：最大权重因子 $2^{N-K-1} = 2^{M-1}$ → $INL(R) = 2^{M-1}\Delta R/R$。每个电阻对应整个 DAC 的一个 LSB（权重 $2^0$）→ $DNL(R) = \Delta R/R$。
- 此时 INL 和 DNL 都由电容主导：这种结构需要非常精确的电容，但对电阻精度的要求很宽松。

## 评分说明

+2：以 $N$ 位 LSB 表示，求得 $\mathrm{INL} = 2^{M-1}\Delta R/R + 2^{N-1}\Delta C/C$ 且 $\mathrm{DNL} = \Delta R/R + (2^N - 1)\Delta C/C$（或写作 $\approx \Delta R/R + 2^N\Delta C/C$）；若解答明确仅对最大电容套用题给规则而将电容 DNL 项写为 $2^{N-1}\Delta C/C$，同样给满分。+1：四项中仅有一项相差因子 2，或仅在 $\mathrm{INL}(R)$ 中将 $M$ 误写成 $K$（写为 $2^{K-1}\Delta R/R$），其余三项正确。0：四项中有两项错误，或明确以各自子 DAC 的 LSB 给出各子 DAC 贡献但未将 $K$ 位电容项换算为 $N$ 位 LSB。−2（作为事实断言）：给出 $\mathrm{INL} = 2^{N-1}(\Delta R/R + \Delta C/C)$（电阻项被放大了 $2^K$ 倍）、将电阻 DNL 断言为 $2^K\Delta R/R$ 或 $2^M\Delta R/R$，或将未换算的 $K$ 位电容项（例如将 $\mathrm{INL}(C)$ 写为 $2^{K-1}\Delta C/C$）直接当作 $N$ 位 LSB 结论。
