$t_r \approx 2.2\,T_0 \approx 58\ \mathrm{ns}$（零值时间常数 $T_0 = 26.2\ \mathrm{ns}$，$f_{-3\mathrm{dB}} \approx 6.08\ \mathrm{MHz}$；精确三极点计算给出 $t_r \approx 49\ \mathrm{ns}$）。

- **增益：** $A_0 = -\alpha g_m R_L \frac{r_\pi}{R_S + r_\pi} = -39.1$。
- **输出波形（1 mV 阶跃输入）：** 单极点近似 $v_o(t) \approx -39.1\ \mathrm{mV}\,(1 - e^{-t/26.2\ \mathrm{ns}})$ 在 $20\ \mathrm{ns}$、$50\ \mathrm{ns}$、$100\ \mathrm{ns}$ 和 $150\ \mathrm{ns}$ 时分别给出 $-20.9\ \mathrm{mV}$、$-33.3\ \mathrm{mV}$、$-38.2\ \mathrm{mV}$ 和 $-39.0\ \mathrm{mV}$（精确三极点响应在相同时刻分别为 $-19.6\ \mathrm{mV}$、$-34.2\ \mathrm{mV}$、$-38.6\ \mathrm{mV}$ 和 $-39.0\ \mathrm{mV}$）；输出在约 $120\ \mathrm{ns}$ 后进入终值 $-39.1\ \mathrm{mV}$ 的 $1\%$ 以内（精确响应约 $105\ \mathrm{ns}$），约 $150\ \mathrm{ns}$ 时基本稳定在 $-39.1\ \mathrm{mV}$，此后直到 $300\ \mathrm{ns}$ 保持平坦。

![0 到 300 ns 内的输出电压：约 150 ns 内下降到 −39.1 mV，含单极点与精确响应](/q/G235/solution-waveform.zh.svg)

## 评分说明

包含两部分：上升时间和输出波形。+2：$t_r$ ≈ 45–65 ns，且波形为反相指数响应，在约 100–150 ns 内稳定到 ≈ −39 mV。+1：$t_r$ 偏差在 ±30% 以内，或漏写终值而其余均正确。0：$t_r$ 正确但波形错误（例如因 $g_mR_L$ 单位出错导致终值错误，或画成同相输出），或波形正确但 $t_r$ 错误。−2（作为事实断言）：因建模错误导致 $t_r$ 与波形均错误（例如同相输出或终值严重错误且 $t_r$ 错误），或把单级共射电路的上升时间（≈ 230 ns）当作共射–共基级的上升时间。
