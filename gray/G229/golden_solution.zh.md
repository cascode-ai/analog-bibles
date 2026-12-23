# 参考答案 - G229

$t_r \approx 2.20\,T_0 \approx 14.5\ \mathrm{ns}$（等价于 $0.35/f_{-3\mathrm{dB}}$，其中 $f_{-3\mathrm{dB}} = 1/(2\pi T_0) \approx 24.2\ \mathrm{MHz}$；精确的两极点阶跃响应给出 $14.4\ \mathrm{ns}$）。

- **增益与主时间常数：** $g_m = 1.94\ \mathrm{mA/V}$，由 $\lambda = 0$ 得 $r_o = \infty$，故低频增益 $A_0 = -g_m R_L = -38.7$。零值时间常数：$C_{gs}R_S = 0.747\ \mathrm{ns}$（$\approx 0.75\ \mathrm{ns}$），$C_{gd}(R_S + R_L + g_m R_L R_S) = 5.84\ \mathrm{ns}$，总时间常数 $T_0 = 6.59\ \mathrm{ns}$。由于两个极点相差约 $206$ 倍，采用 $\tau = T_0$ 的单一主极点（dominant pole）近似即可准确描述阶跃响应。
- **输出波形（1 mV 阶跃输入）：** $v_o(t) \approx -38.7\ \mathrm{mV}\,(1 - e^{-t/6.59\ \mathrm{ns}})$，为反相的一阶指数衰减曲线：$5\ \mathrm{ns}$ 时为 $-20.6\ \mathrm{mV}$（$\approx -21\ \mathrm{mV}$），$10\ \mathrm{ns}$ 时为 $-30.2\ \mathrm{mV}$（$\approx -30\ \mathrm{mV}$），$15.2\ \mathrm{ns}$ 时达到 $-34.9\ \mathrm{mV}$（$90\%$），$20\ \mathrm{ns}$ 时为 $-36.9\ \mathrm{mV}$（$\approx -37\ \mathrm{mV}$）；在 $30.3\ \mathrm{ns}$（$\approx 30\ \mathrm{ns}$）后进入终值 $-38.7\ \mathrm{mV}$ 的 $1\%$ 以内，此后直到 $300\ \mathrm{ns}$ 一直保持在 $-38.7\ \mathrm{mV}$。（位于 $g_m/C_{gd} = 1.38\times 10^{11}\ \mathrm{rad/s}$ 的右半平面零点只在 $t \approx 6.5\ \mathrm{ps}$ 处引起约 $+4.2\ \mu\mathrm{V}$ 的可忽略正向小尖峰。）

![1 mV 阶跃输入下 0–300 ns 内输出电压由 0 按指数规律下降到 −38.7 mV，局部放大图展示 0–35 ns 内的 10%（0.69 ns）与 90%（15.2 ns）点、tr ≈ 14.5 ns 及 30.3 ns 的 1% 建立点](/q/G229/solution-waveform.zh.svg)

## 评分说明

+2：$t_r \approx 13\text{–}16\ \mathrm{ns}$，且画出在数十 ns 内建立到 $\approx -38.7\ \mathrm{mV}$、此后直至 $300\ \mathrm{ns}$ 保持平坦的反相指数波形。+1：上升时间正确但未指明终值或极性，或波形正确而 $t_r$ 略有偏差（$\pm 25\%$ 以内）。0：$t_r$ 正确但波形错误（例如在 $300\ \mathrm{ns}$ 时仍在上升），或波形正确（极性、终值与建立时间尺度正确）而缺少 $t_r$ 或 $t_r$ 偏差超过 $\pm 25\%$（但未出现概念性定义错误）。−2（作为事实断言）：给出非反相终值、终值偏离正确值很大倍数，或将 $1/f_{-3\mathrm{dB}}$（$\approx 41\ \mathrm{ns}$，漏乘 $0.35$ 系数）或 $T_0$（$\approx 6.6\ \mathrm{ns}$，漏乘 $2.2$ 系数）直接当作 10%～90% 上升时间。
